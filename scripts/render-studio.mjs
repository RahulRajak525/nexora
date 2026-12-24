/**
 * Renders product images from the 3D studio.
 *
 *   1. npm run dev            (keep it running)
 *   2. npm run render:studio  [slug ...] [--hero]
 *
 * Writes public/images/products/<slug>-<n>.webp and the manifest
 * src/data/mock/product-media.json (size + blur placeholder per image).
 * With --hero, re-renders public/images/hero/pulse-7.webp.
 * Uses the locally installed Chrome with hardware WebGL.
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.STUDIO_URL ?? "http://localhost:3000";
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public/images/products");
const MANIFEST = path.join(ROOT, "src/data/mock/product-media.json");
const args = process.argv.slice(2);
const wantHero = args.includes("--hero");
const only = args.filter((a) => !a.startsWith("--"));

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist", "--enable-gpu", "--use-angle=default"],
});
const page = await browser.newPage({ viewport: { width: 1400, height: 1700 } });
page.on("pageerror", (e) => console.error("  page error:", e.message));

async function capture(url) {
  await page.goto(url, { waitUntil: "load", timeout: 120_000 });
  await page.waitForSelector("body[data-studio-ready]", { state: "attached", timeout: 120_000 });
  const dataUrl = await page.$eval("#shot canvas", (c) => c.toDataURL("image/png"));
  return Buffer.from(dataUrl.split(",")[1], "base64");
}

if (wantHero) {
  console.log("hero");
  const png = await capture(`${BASE}/studio?item=hero`);
  const trimmed = await sharp(png).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  const pad = Math.round(trimmed.info.height * 0.04);
  await sharp(trimmed.data)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 86, alphaQuality: 90, effort: 6 })
    .toFile(path.join(ROOT, "public/images/hero/pulse-7.webp"));
}

await page.goto(`${BASE}/studio`, { waitUntil: "load" });
await page.waitForSelector("#studio-items", { timeout: 120_000 });
const items = JSON.parse(await page.textContent("#studio-items"));
const manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8").catch(() => "{}"));
await fs.mkdir(OUT_DIR, { recursive: true });

for (const { id, angles } of items) {
  if (only.length && !only.includes(id)) continue;
  if (wantHero && !only.length) break;
  const entries = [];
  for (let i = 0; i < angles; i++) {
    const png = await capture(`${BASE}/studio?item=${id}&angle=${i}`);
    const file = `${id}-${i + 1}.webp`;
    const info = await sharp(png).webp({ quality: 84, effort: 6 }).toFile(path.join(OUT_DIR, file));
    const blur = await sharp(png).resize(16, 16).webp({ quality: 50 }).toBuffer();
    entries.push({
      src: `/images/products/${file}`,
      width: info.width,
      height: info.height,
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    });
    console.log(`${file}  ${(info.size / 1024).toFixed(0)} KB`);
  }
  manifest[id] = entries;
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
await browser.close();
console.log(`manifest: ${Object.keys(sorted).length} products`);
