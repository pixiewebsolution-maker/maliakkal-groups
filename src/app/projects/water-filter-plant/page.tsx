import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { CountUp } from "@/components/CountUp";
import { Faq } from "@/components/Faq";
import { filterFaqs, filterFeatures, filterUses, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Water Filter Plant",
  description:
    "A maintenance-free water treatment plant for lifetime use: no electricity, no chemicals, no cartridges. 900 litres an hour.",
  alternates: { canonical: "/projects/water-filter-plant" },
};

const timeline = [
  { t: "Order confirmed", d: "Send a purchase order or pay the booking fee." },
  { t: "About 23 days", d: "We build your plant. Plants are made to order, not kept in stock." },
  { t: "About 7 days", d: "Your plant travels to you by courier." },
];

export default function FilterPlantPage() {
  return (
    <>
      <section className="container-x pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="rise display text-[clamp(3rem,8vw,6.5rem)] text-forest">Water Filter Plant</h1>
            <p className="rise-1 mt-6 max-w-[52ch] text-xl text-forest">
              A complete, maintenance-free water treatment plant for lifetime use, at a lower cost.
            </p>
            <p data-reveal className="mt-4 max-w-[54ch] text-stone">
              Developed in India for homes and industry alike. Each plant is sized to the quality and quantity of your
              water, and treats muddy, coloured and foul-smelling water without chemicals, so there is no running
              cost.
            </p>
            <div className="rise-2 mt-8 flex flex-wrap gap-3">
              <ButtonLink href={waLink("Hello, I would like to send a purchase order for the Water Filter Plant.")}>
                Send a purchase order
              </ButtonLink>
              <ButtonLink href="/assets/water-filter-plant-brochure.pdf" variant="outline" external>
                Download the catalogue (PDF)
              </ButtonLink>
            </div>
          </div>
          <div className="shadow-card unveil relative overflow-hidden rounded-[2rem] bg-forest text-paper">
            <div className="relative m-3 aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-white">
              <Image
                src="/images/site/water-filter-plant.jpg"
                alt="The iBOI Water Filter Plant: two steel filter columns with pipes and valves"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-contain p-4"
              />
            </div>
            <p className="flex items-baseline gap-3 p-7">
              <CountUp to={900} className="display text-7xl text-lime" />
              <span className="text-paper/80">litres an hour</span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-water">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">A simpler, lower-cost filter</h2>
            <p data-reveal className="mt-6 max-w-[50ch] text-lg text-stone">
              Installation costs little and maintenance costs nothing. Unlike common filters on the market, there are
              no internal filters to change.
            </p>
          </div>
          <ul data-reveal-stagger className="grid gap-3 sm:grid-cols-2">
            {filterFeatures.map((f) => (
              <li key={f} className="flex gap-3 rounded-2xl bg-paper-2 p-5 font-medium text-forest">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Made for</h2>
            <ul data-reveal-stagger className="mt-8 flex flex-wrap gap-2">
              {filterUses.map((u) => (
                <li key={u} className="rounded-full border border-forest/20 bg-paper-2 px-4 py-2 font-medium text-forest">{u}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Delivery in about 30 days</h2>
            <ol data-reveal-stagger className="mt-8 space-y-5">
              {timeline.map((s, i) => (
                <li key={s.t} className="flex gap-5">
                  <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-2xl text-forest">{i + 1}</span>
                  <span>
                    <span className="block text-lg font-semibold text-forest">{s.t}</span>
                    <span className="text-stone">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Two ways to order</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article data-reveal className="lift rounded-[1.5rem] border border-line bg-paper-2 p-8 hover:border-leaf/50">
            <h3 className="display text-3xl text-forest">Purchase order</h3>
            <p className="mt-3 text-stone">
              Send us a purchase order. We issue a proforma invoice, and you pay 100% against it.
            </p>
          </article>
          <article data-reveal className="lift rounded-[1.5rem] border border-line bg-paper-2 p-8 hover:border-leaf/50">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="display text-3xl text-forest">Book and pay on delivery</h3>
              <p className="display text-3xl text-leaf">₹5,024</p>
            </div>
            <p className="mt-3 text-stone">
              Pay a booking fee of ₹5,024 and the balance on delivery. The fee is adjusted against your final
              invoice. If you cancel the order, the booking fee is not returned, because manufacturing starts as soon
              as you confirm.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Questions about the plant</h2>
            <p data-reveal className="mt-6 max-w-[40ch] text-stone">
              Customer care is open 24×7 on{" "}
              <a href={site.customerCareHref} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
                {site.customerCare}
              </a>
              .
            </p>
          </div>
          <Faq items={filterFaqs} />
        </div>
      </section>
    </>
  );
}
