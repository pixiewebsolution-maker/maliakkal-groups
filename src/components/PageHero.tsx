import Image from "next/image";
import { img } from "@/lib/site";
import type { ReactNode } from "react";

export function PageHero({
  title,
  intro,
  image,
  alt,
  children,
  contain = false,
  portrait = false,
}: {
  title: ReactNode;
  intro: string;
  image: string;
  alt: string;
  children?: ReactNode;
  /** For a logo: show the whole picture on white instead of filling the frame. */
  contain?: boolean;
  /** For an upright product picture (1122 × 1402): the frame takes its shape, so nothing is cut off. */
  portrait?: boolean;
}) {
  return (
    <section className="container-x pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="rise display text-[clamp(3rem,8vw,6.5rem)] text-forest">{title}</h1>
          <p className="rise-1 mt-6 max-w-[54ch] text-lg text-stone">{intro}</p>
          {children ? <div className="rise-2 mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        <div className={`unveil relative overflow-hidden rounded-[2rem] ${portrait ? "shadow-card mx-auto aspect-[1122/1402] w-full max-w-[30rem]" : "aspect-[4/3]"} ${contain ? "shadow-card bg-white" : ""}`}>
          <Image src={image.startsWith("http") ? img(image) : image} alt={alt} fill priority sizes={portrait ? "(min-width: 640px) 30rem, 92vw" : "(min-width: 1024px) 45vw, 100vw"} className={contain ? "object-contain p-4 md:p-6" : "object-cover"} />
        </div>
      </div>
    </section>
  );
}
