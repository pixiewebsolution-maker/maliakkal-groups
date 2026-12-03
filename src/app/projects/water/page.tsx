import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { waLink, waterGenerator } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fresh and Alkaline Water Project from Air",
  description:
    "Drinking water made from the atmosphere with AWG Water machines, 1000 litres a day, bottled locally.",
  alternates: { canonical: "/projects/water" },
};

const objectives = [
  "Steady employment and income for many households",
  "Relief from waterborne diseases",
  "Safe drinking water from the atmosphere",
  "Economic development for the whole region",
];

const steps = [
  { t: "Make water from the atmosphere", d: "AWG Water machines draw in air and condense its moisture into water. No well, river or pipeline is needed." },
  { t: "Treat and make alkaline", d: "The water is filtered and treated so it is safe to drink, and made alkaline, without relying on chlorine." },
  { t: "Bottle locally", d: "Local people, trained by us, bottle the water with our machinery." },
  { t: "Sell and earn", d: "Local shops sell the water, and the income stays in the community." },
];

export default function WaterProjectPage() {
  return (
    <>
      <PageHero
        title="Fresh and Alkaline Water Project from Air"
        intro="In many crowded places, drinking water still comes from wells that are no longer safe, or from river and pond water treated with chlorine. Our AWG Water machines make safe drinking water from the atmosphere instead, and the project bottles it locally, bringing safe water and steady work to the same communities."
        image="/images/site/water-splash.jpg"
        alt="Clear water splashing against a blue background"
      >
        <ButtonLink href="#generator">See AWG Water</ButtonLink>
        <ButtonLink href={waLink("Hello, I would like to know more about AWG Water.")} variant="outline">
          Ask on WhatsApp
        </ButtonLink>
      </PageHero>

      <section className="bg-water">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">What the project sets out to do</h2>
          <ul data-reveal-stagger className="space-y-4">
            {objectives.map((o) => (
              <li key={o} className="flex gap-4 rounded-2xl bg-paper-2 p-5 text-lg">
                <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">From air to bottle</h2>
        <ol data-reveal-stagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="border-t-2 border-forest pt-6">
              <span className="display text-5xl text-leaf">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold text-forest">{s.t}</h3>
              <p className="mt-2 text-stone">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-reveal="zoom" className="shadow-card relative mx-auto aspect-square w-full max-w-[30rem] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/site/alkaline-water-poster.jpg"
              alt="Poster for Best Healthy Water, alkaline ionised water"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">The market</h2>
            <p data-reveal className="mt-6 max-w-[54ch] text-lg text-stone">
              We support every producer and retailer with promotional material so the water reaches buyers. We also ask buyers and
              producers for feedback, and use it to improve how the project performs.
            </p>
            <p data-reveal className="mt-4 max-w-[54ch] text-stone">
              Alkaline ionised water is sold alongside fresh drinking water, giving producers two products from one
              network.
            </p>
          </div>
        </div>
      </section>

      <section id="generator" className="scroll-mt-28 bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)]">AWG Water</h2>
              <p className="mt-1 text-lg font-semibold text-lime">water.maliakkalgroup.com · 1000 litres a day capacity</p>
              <p data-reveal className="mt-5 max-w-[52ch] text-lg text-paper/80">
                Safe drinking water from the atmosphere, for homes, offices, hospitals, schools and whole
                villages. It needs electricity, but no water source at all.
              </p>
              <ul data-reveal-stagger className="mt-8 flex flex-wrap gap-2">
                {waterGenerator.features.map((f) => (
                  <li key={f} className="rounded-full border border-paper/20 px-3.5 py-1.5 text-sm">{f}</li>
                ))}
              </ul>
              <div data-reveal className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={waLink("Hello, I would like a quote for AWG Water.")} variant="light">
                  Ask for a quote
                </ButtonLink>
              </div>
            </div>
            <div data-reveal="zoom" className="shadow-card relative aspect-[949/594] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/site/water-generator.jpg"
                alt="Three AWG Water machines: 1000, 500 and 100 litres a day"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div data-reveal className="mt-14 overflow-x-auto rounded-[1.5rem] border border-paper/15">
            <table className="w-full min-w-[44rem] text-left">
              <caption className="sr-only">AWG Water models</caption>
              <thead className="border-b border-paper/15 text-sm text-paper/65">
                <tr>
                  {["Model", "Water a day", "Power use", "Power supply", "Weight", "Water treatment"].map((h) => (
                    <th key={h} scope="col" className="px-5 py-3 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-paper/10">
                {waterGenerator.models.map((m) => (
                  <tr key={m.name}>
                    <th scope="row" className="px-5 py-3.5 font-semibold text-lime">{m.name}</th>
                    <td className="px-5 py-3.5">{m.litres.toLocaleString("en-IN")} litres</td>
                    <td className="px-5 py-3.5">{m.power}</td>
                    <td className="px-5 py-3.5">{m.supply}</td>
                    <td className="px-5 py-3.5">{m.weight}</td>
                    <td className="px-5 py-3.5">{m.treatment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-paper/65">
            Rated at 27°C and 80% relative humidity. Works from 20 to 45°C with humidity above 20%; output is lower in
            cooler or drier air.
          </p>
        </div>
      </section>

      <section className="bg-water">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display max-w-[18ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Why safe water matters</h2>
          <p data-reveal className="mt-5 max-w-[56ch] text-lg text-stone">
            Most of the human body is water, so the water we drink shapes our health. These guides from the project
            explain why.
          </p>
          <div data-reveal-stagger className="mt-10 grid gap-6 lg:grid-cols-2">
            <figure className="shadow-card overflow-hidden rounded-[1.5rem] bg-paper-2">
              <Image src="/images/site/why-water.jpg" alt="Infographic: how much of the brain, lungs, skin, bones and kidneys is water" width={1800} height={1013} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
              <figcaption className="p-5 font-semibold text-forest">How much of our body is water</figcaption>
            </figure>
            <figure className="shadow-card overflow-hidden rounded-[1.5rem] bg-paper-2">
              <Image src="/images/site/alkaline-benefits.jpg" alt="Infographic: health benefits of drinking alkaline water" width={1800} height={1013} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
              <figcaption className="p-5 font-semibold text-forest">Health benefits of alkaline water</figcaption>
            </figure>
          </div>
        </div>
      </section>

    </>
  );
}
