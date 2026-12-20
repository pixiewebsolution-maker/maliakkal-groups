import Image from "next/image";

/** What our FPO (Farmer Producer Organisations) grow, as one fixed picture in four parts: a tea estate, a vegetable farm, a fruit farm and a millet farm. */
const photos = [
  { image: "/images/site/fpo-tea-terraces.jpg", alt: "A tea estate: rows of bright green tea bushes on terraced hills" },
  { image: "/images/site/fpo-vegetable-farm.jpg", alt: "A vegetable farm: long rows of cabbages growing in a field, seen from above" },
  { image: "/images/site/fpo-fruit-orchard.jpg", alt: "A fruit farm: an apple orchard with rows of trees full of ripe red apples" },
  { image: "/images/site/fpo-millet-field.jpg", alt: "A millet farm: a field of foxtail millet, with one ripe millet head bending over" },
];

/** With `stack`, the photos sit one under another on wide screens instead of two by two. */
export function FarmPhotos({ className = "", sizes = "(min-width: 1024px) 22vw, 45vw", stack = false }: { className?: string; sizes?: string; stack?: boolean }) {
  return (
    <ul className={`grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 ${stack ? "lg:grid-cols-1 lg:grid-rows-4" : ""} ${className}`}>
      {photos.map((p) => (
        <li key={p.image} className="relative overflow-hidden">
          <Image src={p.image} alt={p.alt} fill sizes={sizes} className="object-cover" />
        </li>
      ))}
    </ul>
  );
}
