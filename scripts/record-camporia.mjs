// Records the Camporia booking flow as a few screenshots + where each click happens.
// The Projects section turns these into a scroll-driven "clicking" animation.
//
// Run:   npm run record:camporia
// With login (for the booking + payment steps), set the account in the terminal first
// (it is only used for this run, never saved):
//   PowerShell:  $env:CAMPORIA_EMAIL="you@example.com"; $env:CAMPORIA_PASSWORD="..."; npm run record:camporia
//
// Output:
//   public/projects/camporia/01.webp, 02.webp, ...   (the frames)
//   src/data/recordings/camporia.json                 (step list used by the website)
//
// Payment: on the live site it never clicks "Pay", the payment page is only shown.
// The ticket step (ticket printing in "My journeys") needs a finished booking. To record it,
// run Camporia locally in dev mode (payments then run in test mode: no money moves) and point
// the recorder at it. Only then does it click "Pay now" and capture the ticket printing:
//   $env:CAMPORIA_URL="http://localhost:3001"; $env:CAMPORIA_EMAIL="..."; $env:CAMPORIA_PASSWORD="..."; npm run record:camporia

import { mkdir, writeFile, readdir, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const SITE = (process.env.CAMPORIA_URL || "https://camporia-38xz.onrender.com").replace(/\/$/, "");
const OUT_DIR = "public/projects/camporia";
const JSON_FILE = "src/data/recordings/camporia.json";
const VIEW = { width: 1280, height: 800 }; // browser size while recording
const FRAME_WIDTH = 960; // saved frame width (shown at most ~560px wide, so this is sharp on retina)

const email = process.env.CAMPORIA_EMAIL;
const password = process.env.CAMPORIA_PASSWORD;

// Find Edge or Chrome on this computer (or set BROWSER_PATH yourself)
const browserPath =
  process.env.BROWSER_PATH ||
  [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find(existsSync);

if (!browserPath) {
  console.error("No Edge/Chrome found. Set BROWSER_PATH to your browser's .exe path.");
  process.exit(1);
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: browserPath, headless: true });
const page = await browser.newPage();
await page.setViewport(VIEW);

const steps = [];

// Find an element by its visible text (first match that is actually on screen)
async function byText(tag, text) {
  const handles = await page.$$(`xpath/.//${tag}[contains(normalize-space(.), "${text}")]`);
  for (const h of handles) {
    const box = await h.boundingBox();
    if (box && box.width > 0 && box.height > 0) return h;
  }
  throw new Error(`Couldn't find <${tag}> with text "${text}" on ${page.url()}`);
}

// First element matching a CSS selector that is actually on screen
async function visible(selector) {
  for (const h of await page.$$(selector)) {
    const box = await h.boundingBox();
    if (box && box.width > 0 && box.height > 0) return h;
  }
  throw new Error(`Couldn't find a visible "${selector}" on ${page.url()}`);
}

// Screenshot the page and remember where the next click will be (as % of the frame)
// `find` is a function that looks the element up, so it is fresh after scrolling.
async function capture(label, find) {
  await (await find()).evaluate((el) => el.scrollIntoView({ block: "center" }));
  await wait(900);
  const box = await (await find()).boundingBox();
  if (!box) throw new Error(`"${label}": target is not on screen`);
  await hideRealName();
  const n = String(steps.length + 1).padStart(2, "0");
  const png = await page.screenshot();
  await sharp(png).resize({ width: FRAME_WIDTH }).webp({ quality: 72 }).toFile(`${OUT_DIR}/${n}.webp`);
  steps.push({
    src: `/projects/camporia/${n}.webp`,
    label,
    x: +(((box.x + box.width / 2) / VIEW.width) * 100).toFixed(2),
    y: +(((box.y + box.height / 2) / VIEW.height) * 100).toFixed(2),
  });
  console.log(`✔ ${n} ${label}`);
}

// Screenshot without a click (the preview hides the cursor for steps without x/y)
async function captureScreen(label) {
  await hideRealName();
  const n = String(steps.length + 1).padStart(2, "0");
  const png = await page.screenshot();
  await sharp(png).resize({ width: FRAME_WIDTH }).webp({ quality: 72 }).toFile(`${OUT_DIR}/${n}.webp`);
  steps.push({ src: `/projects/camporia/${n}.webp`, label });
  console.log(`✔ ${n} ${label}`);
}

// Click something (looked up fresh, because pages can re-render) and wait for the next page
async function clickAndWait(find) {
  const el = await find();
  await Promise.all([page.waitForNavigation({ waitUntil: "networkidle2", timeout: 90000 }), el.click()]);
  await wait(800);
}

// Clear an input and type a new value into it
async function setField(selector, value) {
  await page.focus(selector);
  await page.keyboard.down("Control");
  await page.keyboard.press("KeyA");
  await page.keyboard.up("Control");
  await page.keyboard.press("Backspace");
  await page.type(selector, value);
  const typed = await page.$eval(selector, (el) => el.value);
  if (typed !== value) throw new Error(`Couldn't fill ${selector}`);
}

// "MMDDYYYY" for a date `offset` days from today (what a date input expects when typed)
function typedDate(offset) {
  const date = new Date(Date.now() + offset * 86400000);
  const parts = [date.getMonth() + 1, date.getDate(), date.getFullYear()];
  return parts.map((n) => String(n).padStart(2, "0")).join("");
}

// The account's real name (read from the payment form) is swapped for a demo name
// on every screenshot after login, e.g. in the header next to the bell icon.
const DEMO_NAME = "Demo Camper";
let realName = "";

async function hideRealName() {
  if (!realName) return;
  await page.evaluate(
    (name, demo) => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.nodeValue.includes(name)) node.nodeValue = node.nodeValue.split(name).join(demo);
      }
    },
    realName,
    DEMO_NAME
  );
}

// Payment page: pick dates and replace the account's name with a demo name.
// Each part is optional: if the page changes, the recording still works.
async function fillDemoTrip() {
  const dateInputs = await page.$$("input[type=date]");
  try {
    if (dateInputs[0]) { await dateInputs[0].click(); await page.keyboard.type(typedDate(14)); }
    if (dateInputs[1]) { await dateInputs[1].click(); await page.keyboard.type(typedDate(16)); }
  } catch { /* dates are a nice-to-have */ }
  try {
    const nameInput = await page.$("xpath/.//label[normalize-space()='Full name']/following::input[1]");
    if (nameInput) {
      realName = (await nameInput.evaluate((el) => el.value)).trim();
      await nameInput.focus();
      await page.keyboard.down("Control");
      await page.keyboard.press("KeyA");
      await page.keyboard.up("Control");
      await page.keyboard.press("Backspace");
      await nameInput.type(DEMO_NAME);
    }
  } catch { /* name is a nice-to-have */ }
  // Demo contact + ID details (dummy values: the frames are public)
  const demo = { "#pay-phone": "9876543210", "#pay-idNumber": "DEMO 1234 5678", "#pay-emName": "Demo Contact", "#pay-emPhone": "9123456780" };
  for (const [selector, value] of Object.entries(demo)) {
    try { if (await page.$(selector)) await setField(selector, value); } catch { /* optional */ }
  }
  await page.keyboard.press("Tab");
  await wait(500);
}

// The ticket prints out of a little printer (GSAP animation) on "My journeys".
// Two frames: mid-print, then the finished ticket.
async function captureTicketPrint() {
  const findTicket = () => byText("button", "Print").catch(() => byText("button", "Download"));
  await page.waitForFunction(() => [...document.querySelectorAll("button")].some((b) => /Print|Download/.test(b.innerText)), { timeout: 30000 });
  // Keep the whole ticket (and the printer above it) on screen
  await (await findTicket()).evaluate((el) => {
    const card = el.closest(".relative.pt-8") || el;
    card.scrollIntoView({ block: "start" });
    window.scrollBy(0, -90);
  });
  await wait(1100);
  await captureScreen("Ticket printing…");
  // The printer leaves once the ticket is out
  await page.waitForFunction(() => !document.querySelector('[class*="-inset-x-2"]'), { timeout: 10000 }).catch(() => {});
  await wait(700);
  await captureScreen("Booked! Ticket ready");
}

async function go(path) {
  await page.goto(SITE + path, { waitUntil: "networkidle2", timeout: 90000 }); // free Render servers can be slow to wake
  await wait(800);
}

try {
  await mkdir(OUT_DIR, { recursive: true });
  await mkdir("src/data/recordings", { recursive: true });
  for (const f of await readdir(OUT_DIR)) if (f.endsWith(".webp")) await unlink(`${OUT_DIR}/${f}`);

  // 1. Home: pick a destination
  await go("/");
  await capture("Pick a destination", () => byText("a", "Rajasthan"));

  // 2. Campsite list: open a camp
  await clickAndWait(() => byText("a", "Rajasthan"));
  await wait(1500); // list loads its cards after the page itself
  await capture("Choose a campsite", () => visible("a[href^='/detail/']"));

  // 3. Campsite page: Book now
  await clickAndWait(() => visible("a[href^='/detail/']"));
  await capture("Hit “Book now”", () => byText("button", "Book now"));

  // 4. Login (only possible with a demo account)
  await clickAndWait(() => byText("button", "Book now"));
  if (email && password) {
    // The frame shows a demo email (it will be public on the portfolio);
    // the real account is typed in only after the screenshot.
    await page.type("#login-email", "demo@camporia.in");
    await page.type("#login-password", "demo-password");
    await capture("Log in", () => byText("button", "Log in"));
    await setField("#login-email", email);
    await setField("#login-password", password);

    // 5. Payment page: show it, point at the pay button, never click it
    await clickAndWait(() => byText("button", "Log in"));
    await wait(1500);
    // Fill the trip form with demo details so the frame looks like a finished booking
    await fillDemoTrip();
    await capture("Confirm & pay", () => byText("button", "Pay").catch(() => byText("button", "Confirm")));

    // 6. Ticket. Test mode (local dev only, no money moves): pay and record the ticket printing.
    const testMode = await page.evaluate(() => document.body.innerText.includes("no money moves"));
    if (testMode) {
      await (await byText("button", "Pay")).click();
      await page.waitForFunction(() => location.pathname.startsWith("/journeys"), { timeout: 60000 });
      await captureTicketPrint();
    } else {
      // Live site: never pays. The ticket is shown only if this account already has a booking.
      await go("/journeys");
      const empty = await page.evaluate(() => document.body.innerText.includes("No trips yet"));
      if (empty) {
        console.log("ℹ No booking yet and payments are off here: skipped the ticket. Record against a local dev run (see the top of this file).");
      } else {
        await captureTicketPrint();
      }
    }
  } else {
    await capture("Log in to book", () => byText("button", "Log in"));
    console.log("ℹ No CAMPORIA_EMAIL / CAMPORIA_PASSWORD set: stopped at the login page.");
  }

  await writeFile(JSON_FILE, JSON.stringify({ url: "https://camporia-38xz.onrender.com", steps }, null, 2) + "\n");
  console.log(`Saved ${steps.length} steps to ${JSON_FILE}`);
} catch (err) {
  console.error("✖ Recording failed:", err.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
