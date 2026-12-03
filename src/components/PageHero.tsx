import Image from "next/image";
import { img } from "@/lib/site";
import type { ReactNode } from "react";

export function PageHero({
  title,
  intro,
  image,
  alt,
  children,
}: {
  title: ReactNode;
  intro: string;
  image: string;
  alt: string;
  children?: ReactNode;
}) {
  return (
    <section className="container-x pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="rise display text-[clamp(3rem,8vw,6.5rem)] text-forest">{title}</h1>
          <p className="rise-1 mt-6 max-w-[54ch] text-lg text-stone">{intro}</p>
          {children ? <div className="rise-2 mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        <div className="unveil relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image src={image.startsWith("http") ? img(image) : image} alt={alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
