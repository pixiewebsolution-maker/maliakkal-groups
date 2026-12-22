import Image from "next/image";

/** What our FPO (Farmer Producer Organisations) grow, as one fixed picture in four parts: a tea estate, a vegetable farm, a fruit farm (pineapple and other fruits) and millets and pulses. */
const photos = [
  { image: "/images/site/fpo-tea-terraces.jpg", alt: "A tea estate: rows of bright green tea bushes on terraced hills" },
  { image: "/images/site/fpo-vegetable-garden.jpg", alt: "A vegetable farm: cabbage, cauliflower, broccoli, tomatoes, brinjal, peppers, gourds and leafy greens growing in rows" },
  { image: "/images/site/fpo-fruit-farm.jpg", alt: "A fruit farm: pineapples in front, with jackfruit, pomegranate, guava, papaya, mango, banana, grapes, strawberries and watermelon" },
  { image: "/images/site/fpo-millets-pulses.jpg", alt: "Millets and pulses: pearl millet, sorghum and foxtail millet growing beside pulse plants, with a wooden tray of millets, green gram, chickpeas and lentils" },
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
