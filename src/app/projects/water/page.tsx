import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { waLink, waterGenerator } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fresh & Alkaline Water Project from Air",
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

/** From our donor proposal: "Community Water Security & Public Welfare Mission". */
const mission = {
  objectives: [
    "Provide accessible drinking water to BPL families and economically weaker sections",
    "Establish sustainable community water stations",
    "Reduce dependence on groundwater and on carrying water in by road",
    "Provide quality-tested, mineral-balanced alkaline drinking water",
    "Support schools, hospitals, orphanages and charitable institutions",
    "Create a sustainable water infrastructure through donor and CSR participation",
  ],
  station: [
    ["Capacity per AWG machine", "1,000 litres a day"],
    ["Machines per person or station", "1"],
    ["Total rated production", "1,000 litres a day"],
    ["Monthly rated production (30 days)", "30,000 litres"],
    ["Storage", "Modular food-grade tanks"],
    ["Water treatment", "Filtration, disinfection and mineralisation"],
    ["Final water", "Quality-tested alkaline drinking water"],
    ["Power requirement", "8.5 kW, three phase"],
    ["Weight", "450 kg"],
  ] as [string, string][],
  beneficiaries: [
    "BPL families and low-income communities",
    "Government schools and colleges",
    "Government hospitals and primary health centres",
    "Orphanages and children's homes",
    "Old-age homes",
    "Rural and remote communities",
    "Disaster-affected areas",
    "Public charitable institutions",
  ],
  sponsor: ["Sponsor one AWG machine", "Sponsor a community water station", "Adopt an entire district"],
};

export default function WaterProjectPage() {
  return (
    <>
      <PageHero
        title="Fresh & Alkaline Water Project from Air"
        intro="In many crowded places, drinking water still comes from wells that are no longer safe, or from river and pond water treated with chlorine. Our AWG Water machines make safe drinking water from the atmosphere instead, and the project bottles it locally, bringing safe water and steady work to the same communities."
        image={waterGenerator.image}
        alt={waterGenerator.alt}
      >
        <ButtonLink href="#technology">How it works</ButtonLink>
        <ButtonLink href="#generator" variant="outline">See AWG Water</ButtonLink>
        <ButtonLink href="#donors" variant="outline">Sponsor a machine</ButtonLink>
        <ButtonLink href={waLink("Hello, I would like to know more about AWG Water.")} variant="outline">
          Ask on WhatsApp
        </ButtonLink>
      </PageHero>

      <section id="technology" className="scroll-mt-28 bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)]">Atmospheric water generation</h2>
            <p data-reveal className="max-w-[52ch] text-lg text-paper/80">
              The air always holds water as invisible vapour. Our AWG Water machines turn that vapour into safe drinking
              water, so a village needs no well, river or pipeline, only electricity.
            </p>
          </div>
          <dl data-reveal-stagger className="mt-12 grid gap-6 border-t border-paper/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Up to 1000 litres", "of drinking water a day"],
              ["20 to 45°C", "working temperature"],
              ["Above 20%", "air humidity needed"],
              ["No water source", "only electricity"],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-paper/70">{l}</dt>
                <dd className="display text-3xl text-lime">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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
        <div className="rounded-[2rem] bg-paper-2 p-8 md:p-12">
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

      <section id="donors" className="scroll-mt-28 bg-paper-2">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display max-w-[20ch] text-[clamp(2.4rem,5vw,4rem)] text-forest">Community Water Security &amp; Public Welfare Mission</h2>
          <p className="mt-3 text-lg font-semibold text-leaf">
            Safe, clean, pure alkaline water, pH 6.5 to 9, through atmospheric water generation (water from air)
          </p>
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="max-w-[56ch] text-lg text-stone">
                We propose a network of community drinking water stations using Atmospheric Water Generators (AWG). The
                project aims to provide safe, clean, alkaline drinking water to economically disadvantaged communities,
                rural populations, schools, hospitals, orphanages, old-age homes and other public institutions.
              </p>
              <p className="display mt-6 max-w-[24ch] text-[clamp(1.6rem,2.6vw,2.2rem)] text-forest">
                No person should be deprived of safe drinking water because of poverty.
              </p>
              <h3 className="mt-10 text-xl font-semibold text-forest">Objectives</h3>
              <ul className="mt-4 space-y-2.5">
                {mission.objectives.map((o) => (
                  <li key={o} className="flex gap-3 text-stone">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-forest">AWG water stations or single machines</h3>
              <p className="mt-2 text-stone">A modular station using 1,000 litres a day Atmospheric Water Generators.</p>
              <div className="mt-5 overflow-x-auto rounded-[1.5rem] border border-line bg-paper">
                <table className="w-full min-w-[24rem] text-left">
                  <caption className="sr-only">Proposed specification of a water station</caption>
                  <tbody className="divide-y divide-line">
                    {mission.station.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row" className="px-5 py-3 font-medium text-stone">{k}</th>
                        <td className="px-5 py-3 font-semibold text-forest">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-stone">
                Actual production depends on temperature, humidity, operating conditions and power availability.
              </p>
              <div className="mt-6 rounded-[1.5rem] bg-forest p-6 text-paper">
                <p className="text-paper/80">Estimated cost of one 1,000 litres a day machine</p>
                <p className="display mt-1 text-5xl text-lime">₹45,00,000</p>
                <p className="mt-2 text-paper/80">
                  Includes the machine, civil works, storage, water treatment, transport, installation, staffing and a
                  10-year AMC.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-xl font-semibold text-forest">Who the programme puts first</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {mission.beneficiaries.map((b) => (
                  <li key={b} className="flex gap-3 text-stone">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2rem] bg-water p-7 md:p-9">
              <h3 className="text-xl font-semibold text-forest">Donor and sponsorship opportunities</h3>
              <p className="mt-2 text-stone">
                We invite individuals, companies, institutions and charitable organisations to help fund the project.
              </p>
              <ul className="mt-4 space-y-2">
                {mission.sponsor.map((t) => (
                  <li key={t} className="flex gap-3 font-semibold text-forest">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-forest">
                One machine, one community, thousands of litres of water: a lasting contribution to humanity.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={waLink("Hello, I would like to sponsor the Community Water Security & Public Welfare Mission.")}>Sponsor on WhatsApp</ButtonLink>
                <ButtonLink href="/donate" variant="outline">Donate</ButtonLink>
              </div>
            </div>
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

    </>
  );
}
