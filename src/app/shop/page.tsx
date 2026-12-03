import type { Metadata } from "next";
import { Suspense } from "react";
import { ExternalLink } from "lucide-react";
import { SimpleHero } from "@/components/SimpleHero";
import { ButtonLink } from "@/components/Button";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { ShopQuery } from "@/components/shop/ShopQuery";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Vitamins and nutrition from our licensed pharmacy, the iBOI Water Filter Plant, annual maintenance and registrations. Order online and confirm on WhatsApp.",
  alternates: { canonical: "/shop" },
};

const more = [
  {
    name: "iBOI Fresh Chicken and Meat",
    text: "Quality frozen meat processed and packed by Meat Products of India Ltd, a Government of Kerala undertaking.",
    href: "https://www.iboi24.com/iboi-fresh-chicken/page-59412472",
    cta: "Shop on iboi24.com",
  },
  {
    name: "iBOI Food Products and FMCG",
    text: "Everyday food and household goods at fair prices, through Janamithra outlets.",
    href: waLink("Hello, I would like to order iBOI food products and FMCG items. Please share the list."),
    cta: "Ask for the list",
  },
  {
    name: "iBOI Home",
    text: "Products for the home.",
    href: waLink("Hello, I would like to know about iBOI Home products."),
    cta: "Ask for the list",
  },
  {
    name: "iBOI Agro and Organic Farming",
    text: "Farm inputs and organic produce through AgriBOI.",
    href: waLink("Hello, I would like to know about AgriBOI agro and organic products."),
    cta: "Ask for the list",
  },
];

export default function ShopPage() {
  return (
    <>
      <SimpleHero
        title="Shop"
        intro={
          <p>
            Add what you need to your cart and send the order. It opens WhatsApp with everything filled in, and our
            team confirms the price, delivery and payment with you. Medicines need a valid prescription.
          </p>
        }
      >
        <ButtonLink href="/cart">View cart</ButtonLink>
        <ButtonLink href="/track-order" variant="outline">
          Track an order
        </ButtonLink>
      </SimpleHero>

      <section className="container-x pb-20">
        <Suspense fallback={<ShopBrowser />}>
          <ShopQuery />
        </Suspense>
      </section>

      <section className="bg-paper-2">
        <div className="container-x py-20 md:py-24">
          <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">More from iBOI</h2>
          <p data-reveal className="mt-4 max-w-[56ch] text-stone">
            These ranges change often, so we share the current list and prices on request.
          </p>
          <ul data-reveal-stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((m) => (
              <li key={m.name} className="shadow-card flex flex-col rounded-[1.5rem] bg-paper p-6">
                <h3 className="display text-2xl text-forest">{m.name}</h3>
                <p className="mt-2 flex-1 text-stone">{m.text}</p>
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-1.5 font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4"
                >
                  {m.cta}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
