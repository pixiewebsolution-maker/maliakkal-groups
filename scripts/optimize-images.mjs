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
const SHARP_TEXT = new Set(["brand-logo", "bucket-we-serve", "bucket-bible-verses", "awg-machine-1000l", "e-gen", "food-range-packs", "foods-range-packs", "food-bucket-set", "foods-bucket-set", "food-kit-set", "foods-kit-set", "food-pack-tea", "food-pack-coffee", "food-pack-noodles", "food-pack-pickle", "food-pack-fruits", "foods-pack-millets", "foods-pack-rice", "foods-pack-vegetables", "foods-pack-fruits", "why-water", "alkaline-benefits", "alkaline-water-poster", "water-filter-plant", "iboi-fresh-chicken", "registration", "fpo-grains-hands", "fpo-tea-terraces", "fpo-vegetable-garden", "fpo-fruit-farm", "fpo-millets-pulses", "mala-johnson-logo", "janamithra-logo", "need-an-answer"]);

// Photos that need their own settings. The water-drops texture is all fine detail, which
// compresses badly, and it is only ever shown as a small 4:3 card.
const OVERRIDES = {
  "photo-1522841147685-ec3230fd52f9": { ratio: 0.75, maxWidth: 828, blur: 0.8, quality: 60 },
};

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

let count = 0;
for (const file of await readdir(SRC)) {
  if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  const { width: srcWidth, height: srcHeight } = await sharp(input).metadata();
  // Photos look the same at 75; posters and infographics keep 90 so small text stays crisp.
  const o = OVERRIDES[name] ?? {};
  const quality = o.quality ?? (SHARP_TEXT.has(name) ? 90 : 75);
  // Every box on the site is landscape or at most 4:5, so very tall photos are cropped
  // to 4:5 around the centre (what object-cover shows anyway) instead of shipping pixels nobody sees.
  const maxRatio = 1.25;
  for (const w of WIDTHS) {
    // Never upscale: wider requests get the full-size image under the same name.
    const width = Math.min(w, srcWidth, o.maxWidth ?? Infinity);
    const ratio = o.ratio ?? (srcHeight / srcWidth > maxRatio ? maxRatio : null);
    let img = sharp(input).resize(
      ratio ? { width, height: Math.round(width * ratio), fit: "cover", position: "centre" } : { width, withoutEnlargement: true },
    );
    if (o.blur) img = img.blur(o.blur);
    await img
      .webp({ quality, alphaQuality: 100, effort: 6, smartSubsample: true })
      .toFile(path.join(OUT, `${name}-${w}.webp`));
    count++;
  }
}
console.log(`Wrote ${count} files to ${OUT}`);
