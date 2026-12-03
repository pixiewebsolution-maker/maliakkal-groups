import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { SimpleHero } from "@/components/SimpleHero";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "HOMEBOI",
  description: "HomeBOI: iBOI products for the home, and iBOI food products and FMCG, through Janamithra outlets.",
  alternates: { canonical: "/homeboi" },
};

const ranges = [
  { t: "iBOI Home", d: "Products for the home." },
  { t: "iBOI Food Products and FMCG", d: "Everyday food and household goods at fair prices." },
  { t: "iBOI Fresh Chicken and Meat", d: "Quality frozen meat processed and packed by Meat Products of India Ltd, a Government of Kerala undertaking." },
];

export default function HomeboiPage() {
  return (
    <>
      <SimpleHero
        title="HOMEBOI"
        intro={
          <p>
            iBOI products for every home, sold through Janamithra outlets and on order. Ranges change often, so ask
            us for the current list and prices.
          </p>
        }
      >
        <ButtonLink href={waLink("Hello, I would like to know about HomeBOI products. Please share the list.")}>
          Ask for the product list
        </ButtonLink>
        <ButtonLink href="/shop" variant="outline">
          Visit the shop
        </ButtonLink>
      </SimpleHero>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <ul data-reveal-stagger className="space-y-4">
            {ranges.map((r) => (
              <li key={r.t} className="shadow-card rounded-[1.5rem] bg-paper-2 p-7">
                <h2 className="display text-3xl text-forest">{r.t}</h2>
                <p className="mt-2 text-stone">{r.d}</p>
              </li>
            ))}
          </ul>
          <div data-reveal="zoom" className="shadow-card relative aspect-[1400/721] self-start overflow-hidden rounded-[2rem] bg-paper-2">
            <Image
              src="/images/site/iboi-fresh-chicken.jpg"
              alt="iBOI Fresh chicken advertisement showing fresh chicken pieces"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>
    </>
  );
}
