// Replace the resume with a new PDF and publish it in one command.
//
//   npm run resume "C:\Users\maaz\Downloads\My New Resume.pdf"
//
// What it does:
//   1. Copies your PDF over public/resume/Mohammad_Maaz_A_Shaikh.pdf
//      (same file name, so the website link never has to change)
//   2. Commits it and pushes it to GitHub -> Netlify redeploys the site automatically
//
// Add --no-push to only copy + commit (e.g. if you want to check it first).

import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";

const TARGET = "public/resume/Mohammad_Maaz_A_Shaikh.pdf";

const args = process.argv.slice(2);
const noPush = args.includes("--no-push");
const source = args.find((a) => !a.startsWith("--"));

const fail = (msg) => {
  console.error(`✖ ${msg}`);
  process.exit(1);
};
const git = (...gitArgs) => execFileSync("git", gitArgs, { stdio: "pipe" }).toString().trim();

// --- Checks -------------------------------------------------------------
if (!source) fail('Give the path to your new resume, e.g.  npm run resume "C:\\Downloads\\resume.pdf"');
if (!existsSync(source)) fail(`File not found: ${source}`);
if (!statSync(source).isFile()) fail(`That's a folder, not a file: ${source}`);

// A real PDF always starts with "%PDF"
if (readFileSync(source).subarray(0, 4).toString() !== "%PDF") fail("That file is not a PDF.");

const sizeMb = statSync(source).size / 1024 / 1024;
if (sizeMb > 10) fail(`The PDF is ${sizeMb.toFixed(1)} MB. Please keep it under 10 MB so it downloads quickly.`);

try {
  git("rev-parse", "--is-inside-work-tree");
} catch {
  fail("This folder is not a git repository.");
}

// --- Replace + publish --------------------------------------------------
copyFileSync(source, TARGET);
console.log(`✔ Copied to ${TARGET} (${(sizeMb * 1024).toFixed(0)} KB)`);

if (!git("status", "--porcelain", "--", TARGET)) {
  console.log("ℹ This is the same file as the current resume. Nothing to publish.");
  process.exit(0);
}

// Commit only the resume, even if other files are changed
git("commit", "-m", "Update resume", "--", TARGET);
console.log("✔ Committed");

if (noPush) {
  console.log("ℹ Skipped push (--no-push). Run `git push` when ready.");
} else {
  try {
    execFileSync("git", ["push"], { stdio: "inherit" });
    console.log("✔ Pushed. The site will show the new resume after the next deploy (1-2 min).");
  } catch {
    fail("Push failed (no internet or not logged in to GitHub?). The commit is saved: run `git push` later.");
  }
}
