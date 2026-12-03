import type { Metadata } from "next";
import Image from "next/image";
import { Check, Sun, PlugZap, Factory } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { eGenerator, photo, img, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "iBOI E-Generator",
  description:
    "A silent, emission-free battery generator that replaces diesel. Available from 24 kWh to 124 kWh. Charges from the grid or solar.",
  alternates: { canonical: "/projects/e-generator" },
};

const flow = [
  { icon: Sun, t: "Charge from solar or the grid", d: "Solar panels, the grid, or both charge its lithium-ion batteries. The grid charges it in about 2 hours." },
  { icon: PlugZap, t: "Store the power", d: "The batteries hold the power until you need it, with over 90% of it coming back out." },
  { icon: Factory, t: "Power your site", d: "It takes over the moment the power goes, with clean, steady power for homes, shops, offices and sites." },
];

const uses = ["Homes and flats", "Shops and offices", "Hospitals and clinics", "Schools and hostels", "Farms and cold storage", "Events and outdoor work", "Construction sites"];

export default function EGeneratorPage() {
  return (
    <>
      <PageHero
        // A non-breaking hyphen keeps "E-Generator" on one line in the big heading.
        title="iBOI E‑Generator"
        intro={`A clean, silent replacement for the diesel generator. It runs on lithium-ion batteries, makes no fumes or noise, and costs about a quarter as much to run. Available from ${eGenerator.range}.`}
        image={photo("1589276534126-adef63a95e05")}
        alt="Solar panels in a field beside battery storage units"
      >
        <ButtonLink href={waLink("Hello, I would like a quote for the iBOI E-Generator.")}>Ask for a quote</ButtonLink>
        <ButtonLink href={site.phoneHref} variant="outline">
          Call {site.phone}
        </ButtonLink>
      </PageHero>

      <section className="bg-forest text-paper">
        <div className="container-x py-16 md:py-20">
          <dl data-reveal-stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-paper/70">sizes available</dt>
              <dd className="display text-4xl text-lime">{eGenerator.range}</dd>
            </div>
            {eGenerator.facts.slice(0, 3).map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-paper/70">{l}</dt>
                <dd className="display text-4xl text-lime">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">How it works</h2>
        <ol data-reveal-stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {flow.map(({ icon: Icon, t, d }, i) => (
            <li key={t} className="lift rounded-[1.5rem] bg-paper-2 p-7">
              <div className="flex items-center justify-between">
                <span className="display text-5xl text-leaf">{i + 1}</span>
                <Icon className="h-6 w-6 text-forest" aria-hidden />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-forest">{t}</h3>
              <p className="mt-2 text-stone">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-reveal="zoom" className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:aspect-auto">
            <Image
              src={img(photo("1742899273038-67ff67477663"))}
              alt="Rows of battery cells with red and blue terminals"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Why it beats diesel</h2>
            <ul data-reveal-stagger className="mt-8 space-y-3">
              {eGenerator.features.map((f) => (
                <li key={f} className="flex gap-3 text-lg">
                  <Check className="mt-1.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-8 max-w-[52ch] text-stone">
              Running cost is about ₹8 to ₹10 a unit, against ₹40 to ₹50 for a diesel generator. Charged from solar
              panels, it costs almost nothing to run.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Where it fits</h2>
            <ul data-reveal-stagger className="mt-8 flex flex-wrap gap-2">
              {uses.map((u) => (
                <li key={u} className="rounded-full border border-forest/20 bg-paper-2 px-4 py-2 font-medium text-forest">
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div className="shadow-card self-start rounded-[2rem] bg-forest p-8 text-paper md:p-10">
            <h2 data-reveal className="display text-4xl">Get a quote</h2>
            <p className="mt-3 text-paper/80">
              Tell us what you need to run and for how long. We&apos;ll suggest the right size, from {eGenerator.range},
              and send a quote for supply and installation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={waLink("Hello, I would like a quote for the iBOI E-Generator.")} variant="light">
                WhatsApp us
              </ButtonLink>
              <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent("iBOI E-Generator quote")}`} variant="outline-light">
                Email us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
