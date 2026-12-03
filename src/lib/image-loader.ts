"use client";

/**
 * Image loader for next/image. Nothing goes through Vercel's image optimiser:
 * - Unsplash photos are resized by Unsplash's own image CDN.
 * - The site's own images use pre-built WebP files from scripts/optimize-images.mjs
 *   (public/images/opt/<name>-<width>.webp).
 * Anything else is served as it is.
 */

// Keep in step with WIDTHS in scripts/optimize-images.mjs and the sizes in next.config.ts.
const WIDTHS = [256, 384, 640, 828, 1080, 1280, 1920];

export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 80));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }

  const local = src.match(/^\/images\/(?:site\/)?([a-z0-9-]+)\.(?:jpe?g|png|webp)$/);
  if (local) {
    const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
    return `/images/opt/${local[1]}-${w}.webp`;
  }

  return src;
}
