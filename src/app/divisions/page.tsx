import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { divisions, waLink, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our divisions",
  description:
    "Food Mall 24, Agri Mall 24, One Nation One Price 24, the Maliakkal Foundation and Maliakkal International Group Pvt. Ltd.",
  alternates: { canonical: "/divisions" },
};

export default function DivisionsPage() {
  return (
    <>
      <section className="container-x pt-10 pb-12 md:pt-16">
        <h1 className="rise display max-w-[14ch] text-[clamp(3rem,8vw,6.5rem)] text-forest">Five ventures, one purpose</h1>
        <p className="rise-1 mt-6 max-w-[58ch] text-lg text-stone">
          Each Maliakkal venture answers one everyday need: food on the table, a fair price for farmers, the same
          price in every state, care for the deserving, and the trade that funds it all.
        </p>
        <nav aria-label="Divisions on this page" className="rise-2 mt-8">
          <ul data-reveal-stagger className="flex flex-wrap gap-2">
            {divisions.map((d) => (
              <li key={d.slug}>
                <a
                  href={`#${d.slug}`}
                  className="inline-flex items-stretch overflow-hidden rounded-full border border-forest/15 bg-paper-2 font-semibold text-forest transition-colors hover:border-leaf"
                >
                  <span className="px-4 py-2">{d.name}</span>
                  <span className="display grid place-items-center bg-leaf px-3 text-white">{d.badge}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <div className="container-x space-y-6 pb-24">
        {divisions.map((d, i) => {
          const dark = i % 2 === 1;
          return (
            <section
              key={d.slug}
              id={d.slug}
              className={`shadow-card group grid scroll-mt-28 overflow-hidden rounded-[2rem] lg:grid-cols-2 ${dark ? "bg-forest text-paper" : "bg-paper-2"}`}
            >
              <div className={`relative aspect-[4/3] lg:aspect-auto lg:min-h-[30rem] ${dark ? "lg:order-2" : ""}`}>
                <Image
                  src={img(d.image)}
                  alt={d.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-14">
                <h2 className={`display text-[clamp(2.4rem,4.5vw,3.8rem)] ${dark ? "text-paper" : "text-forest"}`}>
                  {d.name}
                  <span className="ml-3 inline-block -translate-y-[0.12em] rounded-full bg-leaf px-3.5 py-1.5 align-middle text-2xl leading-none whitespace-nowrap text-white">
                    {d.badge}
                  </span>
                </h2>
                <p className={`mt-5 max-w-[52ch] text-lg ${dark ? "text-paper/80" : "text-stone"}`}>{d.body}</p>
                <ul data-reveal-stagger className="mt-6 space-y-2.5">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className={`mt-1 h-4 w-4 shrink-0 ${dark ? "text-lime" : "text-leaf"}`} aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <div data-reveal className="mt-8">
                  <ButtonLink
                    href={waLink(`Hello, I would like to know more about ${d.name}${d.badge === "24" ? " 24" : ""}.`)}
                    variant={dark ? "light" : "primary"}
                  >
                    Ask about {d.name}
                  </ButtonLink>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
