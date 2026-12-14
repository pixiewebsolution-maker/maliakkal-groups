"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** Farms and crops of our FPO (Farmer Producer Organisations). The photos the client chose. */
const slides = [
  { image: "/images/site/fpo-tea-terraces.jpg", alt: "Rows of bright green tea bushes on terraced hills" },
  { image: "/images/site/fpo-grain-field.jpg", alt: "Ears of green grain ripening in a field" },
  { image: "/images/site/fpo-grains-hands.jpg", alt: "Hands holding out different kinds of grains and millets over the soil" },
  { image: "/images/site/fpo-crop-tractor.jpg", alt: "A tractor spraying a large green crop field at sunrise" },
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
