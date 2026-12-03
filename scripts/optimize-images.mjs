// Builds responsive WebP versions of the site's own images.
//
//   node scripts/optimize-images.mjs
//
// Reads full-quality masters from assets/images/ and writes
// public/images/opt/<name>-<width>.webp for every width the site asks for.
// src/lib/image-loader.ts points <Image> at these files, so Vercel serves them
// as plain static files and never has to optimise images on the fly.
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets/images";
const OUT = "public/images/opt";

// Keep in step with WIDTHS in src/lib/image-loader.ts.
const WIDTHS = [256, 384, 640, 828, 1080, 1280, 1920];

// Images with small text (posters, infographics, product shots) get a higher quality.
const SHARP_TEXT = new Set(["brand-card", "why-water", "alkaline-benefits", "alkaline-water-poster", "water-filter-plant", "iboi-fresh-chicken", "registration"]);

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

let count = 0;
for (const file of await readdir(SRC)) {
  if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  const { width: srcWidth } = await sharp(input).metadata();
  const quality = SHARP_TEXT.has(name) ? 92 : 82;
  for (const w of WIDTHS) {
    // Never upscale: wider requests get the full-size image under the same name.
    await sharp(input)
      .resize({ width: Math.min(w, srcWidth), withoutEnlargement: true })
      .webp({ quality, alphaQuality: 100, effort: 6, smartSubsample: true })
      .toFile(path.join(OUT, `${name}-${w}.webp`));
    count++;
  }
}
console.log(`Wrote ${count} files to ${OUT}`);
