"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** Farms our FPO (Farmer Producer Organisations) work on. Landscapes only, no photos of people, by request. */
const slides = [
  { image: "/images/site/farm-tea-hills.jpg", alt: "Rolling green hills covered in tea plantations, with a lone tree" },
  { image: "/images/site/farm-rice-terraces.jpg", alt: "Bright green terraced rice fields on a hillside" },
  { image: "/images/site/crop-rice.jpg", alt: "A green rice paddy field with young rice plants, and hills in the mist behind" },
  { image: "/images/site/farm-banana.jpg", alt: "Banana trees with large green leaves in a plantation" },
  { image: "/images/site/farm-crop-rows.jpg", alt: "Long rows of green vegetable crops seen from above" },
  { image: "/images/site/farm-fields.jpg", alt: "Patchwork farm fields of different crops around a farmhouse, seen from above" },
];

const EVERY_MS = 4500;

/**
 * Farm photos that cross-fade on their own every few seconds. It pauses while the pointer or keyboard focus is on it,
 * and doesn't move on its own for people who ask for reduced motion. The dots pick a photo.
 */
export function FarmCarousel({ className = "", sizes = "(min-width: 1024px) 45vw, 100vw" }: { className?: string; sizes?: string }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setCurrent((i) => (i + 1) % slides.length), EVERY_MS);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Farms our FPO (Farmer Producer Organisations) work on"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.image}
          aria-hidden={i !== current}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.image}
            alt={s.alt}
            fill
            sizes={sizes}
            className={`object-cover transition-transform duration-[6000ms] ease-out ${i === current ? "scale-105" : "scale-100"} motion-reduce:scale-100`}
          />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Show photo ${i + 1} of ${slides.length}`}
            aria-current={i === current}
            className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${i === current ? "w-7 bg-paper" : "w-2.5 bg-paper/55 hover:bg-paper/80"}`}
          />
        ))}
      </div>
    </div>
  );
}
