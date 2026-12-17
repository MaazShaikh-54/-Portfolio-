// Converts every image in assets/images into a small WebP file in public/images.
// Run it with:  npm run images   (run again whenever you add or change a picture)
//
// - Originals stay untouched in assets/images (they are NOT shipped to visitors).
// - Each image is resized to the width it is actually shown at (x2 for sharp
//   "retina" screens), so the browser never downloads more pixels than it needs.

import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputDir = "assets/images";
const outputDir = "public/images";

// Max width (px) per image. Anything not listed uses `defaultWidth`.
const widths = {
  "hero-portrait": 760, // shown at up to 380px wide
  "hero-image": 416,
  "camporia-logo": 176, // shown at 88px wide
  "camporia-bg": 900, //   card is at most 448px wide
};
const defaultWidth = 1600;

const supported = [".png", ".jpg", ".jpeg", ".webp", ".avif", ".tiff", ".gif"];

await mkdir(outputDir, { recursive: true });

let files = [];
try {
  files = (await readdir(inputDir)).filter((f) => supported.includes(path.extname(f).toLowerCase()));
} catch {
  console.error(`Folder "${inputDir}" not found. Put your original images there first.`);
  process.exit(1);
}

if (files.length === 0) console.log(`No images found in ${inputDir}.`);

let failed = 0;
for (const file of files) {
  const name = path.parse(file).name;
  const output = path.join(outputDir, `${name}.webp`);
  try {
    const info = await sharp(path.join(inputDir, file))
      .rotate() // respect phone-camera orientation
      .resize({ width: widths[name] ?? defaultWidth, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(output);
    console.log(`✔ ${file} -> ${output} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`);
  } catch (err) {
    // One broken file shouldn't stop the others from converting.
    failed++;
    console.error(`✖ ${file}: ${err.message}`);
  }
}

if (failed) process.exit(1);
