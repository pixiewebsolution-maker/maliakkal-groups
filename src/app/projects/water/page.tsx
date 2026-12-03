import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fresh and Alkaline Water Project",
  description:
    "Rain harvest ponds, local bottling and steady jobs. Register as a water producer, distributor or retailer.",
  alternates: { canonical: "/projects/water" },
};

const objectives = [
  "Steady employment and income for many households",
  "Relief from waterborne diseases",
  "Access to clean drinking water",
  "Economic development for the whole region",
];

const steps = [
  { t: "Harvest the rain", d: "Rain runoff is collected in harvest ponds instead of flowing away to lakes and the sea." },
  { t: "Test and treat", d: "Water is tested for dissolved waste and treated so it is safe to drink, without relying on chlorine." },
  { t: "Bottle locally", d: "Local people, trained by us, bottle the water with our machinery." },
  { t: "Sell and earn", d: "Producers, distributors and retailers sell the water and keep the income in their community." },
];

const roles = [
  { t: "Water Producer", d: "Run a harvest pond and bottling unit in your area." },
  { t: "Distributor", d: "Move bottled water from producers to shops in your district." },
  { t: "Retailer", d: "Sell Fresh and Alkaline water to customers from your shop." },
];

export default function WaterProjectPage() {
  return (
    <>
      <PageHero
        title="Water project and treatment plants"
        intro="In many crowded places, drinking water still comes from wells that are no longer safe, or from river and pond water treated with chlorine that harms health. Our Fresh and Alkaline Water Project brings safe water and steady work to the same communities."
        image="/images/site/water-splash.jpg"
        alt="Clear water splashing against a blue background"
      >
        <ButtonLink href="#register">Register for the project</ButtonLink>
        <ButtonLink href="/assets/water-project-brochure.pdf" variant="outline" external>
          Download the brochure (PDF, 3 MB)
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
        <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">From rain to bottle</h2>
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
              We support every partner with promotional material so the water reaches buyers. We also ask buyers and
              partners for feedback, and use it to improve how the project performs.
            </p>
            <p data-reveal className="mt-4 max-w-[54ch] text-stone">
              Alkaline ionised water is sold alongside fresh drinking water, giving partners two products from one
              network.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-water">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display max-w-[18ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Why clean water matters</h2>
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

      <section id="register" className="scroll-mt-28 bg-forest text-paper">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)]">Register for the Water Project</h2>
            <p data-reveal className="mt-6 max-w-[48ch] text-lg text-paper/80">
              Choose your role. The registration fee is ₹1,024 (one thousand and twenty-four rupees) and is not
              refundable.
            </p>
            <p className="mt-4 text-paper/70">
              Questions about registering? Write to us on WhatsApp and we will reply.
            </p>
          </div>
          <ul data-reveal-stagger className="space-y-4">
            {roles.map((r) => (
              <li key={r.t} className="flex flex-col gap-4 rounded-[1.5rem] border border-paper/15 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="display text-3xl text-lime">{r.t}</h3>
                  <p className="mt-1 text-paper/75">{r.d}</p>
                </div>
                <ButtonLink
                  href={waLink(`Hello, I would like to register as a ${r.t} for the Water Project (fee ₹1,024).`)}
                  variant="light"
                  className="shrink-0"
                >
                  Register
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
