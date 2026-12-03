import type { ReactNode } from "react";

/** Text-only page opening, for pages without a photo. */
export function SimpleHero({ title, intro, children }: { title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <section className="container-x pt-10 pb-12 md:pt-16 md:pb-16">
      <h1 className="rise display max-w-[16ch] text-[clamp(3rem,8vw,6.5rem)] text-forest">{title}</h1>
      <div className="rise-1 mt-6 max-w-[60ch] text-lg text-stone">{intro}</div>
      {children ? <div className="rise-2 mt-8 flex flex-wrap gap-3">{children}</div> : null}
    </section>
  );
}
