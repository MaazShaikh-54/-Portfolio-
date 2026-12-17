/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is fully static, so build plain HTML/CSS/JS into the `out` folder.
  // No server needed: it loads fast and is cheap to host (Netlify, GitHub Pages, ...).
  output: "export",

  // Images are already converted to small WebP files by `npm run images`,
  // so Next.js doesn't need an image server.
  images: { unoptimized: true },
};

export default nextConfig;
