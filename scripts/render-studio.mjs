/**
 * Renders product images from the 3D studio.
 *
 *   1. npm run dev            (keep it running)
 *   2. npm run render:studio  [slug ...] [--products | --extras] [--hero]
 *
 * Products: public/images/products/<slug>-<n>.webp (and <slug>--<finish>-<n>.webp for
 *           colour variants) + src/data/mock/product-media.json
 * Extras:   transparent cut-outs (public/images/cutouts) and multi-product
 *           scenes (public/images/scenes) + src/data/mock/studio-media.json
 * --hero:   re-renders public/images/hero/pulse-7.webp
 * With no flag, products and extras are both rendered.
 * Uses the locally installed Chrome with hardware WebGL.
 * STUDIO_URL points at another server, e.g. a `NEXORA_STUDIO=1 next build`
 * served by `next start -p 3124` (STUDIO_URL=http://localhost:3124).
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.STUDIO_URL ?? "http://localhost:3000";
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public/images/products");
const MANIFEST = path.join(ROOT, "src/data/mock/product-media.json");
const EXTRAS_MANIFEST = path.join(ROOT, "src/data/mock/studio-media.json");
const args = process.argv.slice(2);
const wantHero = args.includes("--hero");
const only = args.filter((a) => !a.startsWith("--"));
const onlyProducts = args.includes("--products");
const onlyExtras = args.includes("--extras");
const doProducts = !onlyExtras && !(wantHero && !only.length && !onlyProducts);
const doExtras = !onlyProducts && !(wantHero && !only.length && !onlyExtras);

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist", "--enable-gpu", "--use-angle=default"],
});
const page = await browser.newPage({ viewport: { width: 1400, height: 1700 } });
page.on("pageerror", (e) => console.error("  page error:", e.message));

async function trimPad(png) {
  const trimmed = await sharp(png).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  const pad = Math.round(trimmed.info.height * 0.04);
  return sharp(trimmed.data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } });
}

async function entryFor(file, info, png) {
  const blur = await sharp(png).resize(16, 16, { fit: "inside" }).webp({ quality: 50 }).toBuffer();
  return { src: file, width: info.width, height: info.height, blurDataURL: `data:image/webp;base64,${blur.toString("base64")}` };
}

async function capture(url) {
  await page.goto(url, { waitUntil: "load", timeout: 120_000 });
  await page.waitForSelector("body[data-studio-ready]", { state: "attached", timeout: 120_000 });
  const dataUrl = await page.$eval("#shot canvas", (c) => c.toDataURL("image/png"));
  return Buffer.from(dataUrl.split(",")[1], "base64");
}

if (wantHero) {
  console.log("hero");
  const png = await capture(`${BASE}/studio?item=hero`);
  await (await trimPad(png)).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(path.join(ROOT, "public/images/hero/pulse-7.webp"));
}

await page.goto(`${BASE}/studio`, { waitUntil: "load" });
await page.waitForSelector("#studio-items", { timeout: 120_000 });
const { items, scenes } = JSON.parse(await page.textContent("#studio-items"));
const manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8").catch(() => "{}"));
const extras = JSON.parse(await fs.readFile(EXTRAS_MANIFEST, "utf8").catch(() => "{}"));
extras.cutouts ??= {};
extras.scenes ??= {};
await fs.mkdir(OUT_DIR, { recursive: true });

/* One manifest key per finish: "<slug>" for the default, "<slug>--<finish>" for colour variants. */
for (const { id, angles, finishes = [] } of doProducts ? items : []) {
  if (only.length && !only.includes(id)) continue;
  for (const finish of [null, ...finishes]) {
    const key = finish ? `${id}--${finish}` : id;
    const entries = [];
    for (let i = 0; i < angles; i++) {
      const png = await capture(`${BASE}/studio?item=${id}&angle=${i}${finish ? `&finish=${finish}` : ""}`);
      const file = `/images/products/${key}-${i + 1}.webp`;
      const info = await sharp(png).webp({ quality: 84, effort: 6 }).toFile(path.join(ROOT, "public", file));
      entries.push(await entryFor(file, info, png));
      console.log(`${key}-${i + 1}.webp  ${(info.size / 1024).toFixed(0)} KB`);
    }
    manifest[key] = entries;
  }
}

if (doExtras) {
  for (const dir of ["cutouts", "scenes"]) await fs.mkdir(path.join(ROOT, "public/images", dir), { recursive: true });
  for (const { id, cutout } of items) {
    if (cutout === undefined || cutout === null || (only.length && !only.includes(id))) continue;
    const png = await capture(`${BASE}/studio?item=${id}&angle=${cutout}&cutout=1`);
    const file = `/images/cutouts/${id}.webp`;
    const info = await (await trimPad(png)).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(path.join(ROOT, "public", file));
    extras.cutouts[id] = await entryFor(file, info, png);
    console.log(`cutout ${id}  ${(info.size / 1024).toFixed(0)} KB`);
  }
  for (const { id } of scenes) {
    if (only.length && !only.includes(id)) continue;
    const png = await capture(`${BASE}/studio?scene=${id}`);
    const file = `/images/scenes/${id}.webp`;
    const info = await sharp(png).webp({ quality: 84, effort: 6 }).toFile(path.join(ROOT, "public", file));
    extras.scenes[id] = await entryFor(file, info, png);
    console.log(`scene ${id}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}

const sortKeys = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(MANIFEST, JSON.stringify(sortKeys(manifest), null, 2) + "\n");
await fs.writeFile(EXTRAS_MANIFEST, JSON.stringify({ cutouts: sortKeys(extras.cutouts), scenes: sortKeys(extras.scenes) }, null, 2) + "\n");
await browser.close();
console.log(`manifests: ${Object.keys(manifest).length} products, ${Object.keys(extras.cutouts).length} cutouts, ${Object.keys(extras.scenes).length} scenes`);
