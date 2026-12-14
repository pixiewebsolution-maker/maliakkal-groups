"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type Pack = { name: string; image: string; alt: string };

/**
 * Product packs in a grid. Tapping one opens it full size, so the writing on the pack can be read.
 * `cols={3}` lays five packs out three and two; `cols={2}` lays four out two and two. With `match`, the two-column
 * list is narrowed so its packs are the same size as a three-column list beside it. With `row`, all the packs sit in
 * one row on large screens. `itemClass` replaces the width of each item, for a single large image.
 */
const rowWidth: Record<number, string> = { 4: "lg:w-[calc(25%-0.75rem)]", 5: "lg:w-[calc(20%-0.8rem)]" };

export function PackGallery({ packs, cols = 3, match = false, row = false, sizes, className = "", itemClass }: { packs: readonly Pack[]; cols?: 2 | 3; match?: boolean; row?: boolean; sizes?: string; className?: string; itemClass?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + packs.length) % packs.length));
  const item = itemClass ?? `${cols === 3 ? "w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)]" : "w-[calc(50%-0.5rem)]"} ${row ? (rowWidth[packs.length] ?? "") : ""}`;
  const current = open === null ? null : packs[open];

  return (
    <>
      <ul className={`flex flex-wrap justify-center gap-4 ${cols === 2 && match ? `mx-auto sm:w-2/3 ${row ? "lg:w-full" : ""}` : ""} ${className}`}>
        {packs.map((p, i) => (
          <li key={p.name} className={item}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-[1122/1402] w-full overflow-hidden rounded-[1.25rem] shadow-card focus-visible:outline-offset-4"
            >
              <Image src={p.image} alt={p.alt} fill sizes={sizes ?? "(min-width: 1024px) 14rem, (min-width: 640px) 30vw, 45vw"} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <span className="sr-only">Open {p.name} full size</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        aria-label={current?.name}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
      >
        {current ? (
          <div className="relative flex flex-col items-center gap-3 p-3">
            <Image
              src={current.image}
              alt={current.alt}
              width={1122}
              height={1402}
              sizes="min(92vw, 68vh)"
              className="h-auto max-h-[82vh] w-auto max-w-[92vw] rounded-[1.25rem]"
            />
            <div className="flex items-center gap-3">
              {packs.length > 1 && (
                <button type="button" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full bg-paper text-forest hover:bg-lime" aria-label="Previous pack">
                  <ChevronLeft className="h-6 w-6" aria-hidden />
                </button>
              )}
              <button type="button" onClick={() => setOpen(null)} className="inline-flex h-12 items-center gap-2 rounded-full bg-paper px-5 font-semibold text-forest hover:bg-lime">
                <X className="h-5 w-5" aria-hidden />
                Close
              </button>
              {packs.length > 1 && (
                <button type="button" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-full bg-paper text-forest hover:bg-lime" aria-label="Next pack">
                  <ChevronRight className="h-6 w-6" aria-hidden />
                </button>
              )}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
