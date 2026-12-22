import type { Metadata } from "next";
import Image from "next/image";
import { ChartLine, HandCoins, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { eGenerator, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Power project",
  description: "The Maliakkal Groups Power project: clean power from wind and sun. Invest through shares, donate, or see the project projections.",
  alternates: { canonical: "/projects/power" },
};

export default function PowerPage() {
  return (
    <>
      <PageHero
        title="Power"
        intro="Clean power from wind and sun, for homes, farms and villages. You can take part in three ways: buy investor shares, donate, or read the project projections."
        image="/images/site/power-wind-solar.webp"
        alt="A row of small vertical wind turbines under a frame of solar panels on a rooftop"
      >
        <ButtonLink href="#shares">Investor shares</ButtonLink>
        <ButtonLink href="#donate" variant="donate">Donate</ButtonLink>
        <ButtonLink href="#projections" variant="outline">Project projections</ButtonLink>
      </PageHero>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-6 lg:grid-cols-3">
          <article id="shares" className="scroll-mt-28 flex flex-col rounded-[2rem] bg-forest p-7 text-paper md:p-9">
            <HandCoins className="h-8 w-8 text-lime" aria-hidden />
            <h2 className="display mt-4 text-4xl">Investor shares</h2>
            <p className="mt-3 text-paper/80">
              Take part in the Power project by investing in shares. The proposed share value ranges from 1.24 paise to ₹1.24 lakh per share (Except Transport and Taxes). The share terms
              are being finalised, so tell us you&apos;re interested and we&apos;ll contact you as soon as they&apos;re ready.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <ButtonLink href={waLink("Hello, I am interested in investor shares in the Power project.")} variant="light">
                I&apos;m interested
              </ButtonLink>
              <ButtonLink href="/membership" variant="outline-light">About shares</ButtonLink>
            </div>
          </article>

          <article id="donate" className="scroll-mt-28 flex flex-col rounded-[2rem] bg-paper-2 p-7 md:p-9">
            <HeartHandshake className="h-8 w-8 text-saffron-2" aria-hidden />
            <h2 className="display mt-4 text-4xl text-forest">Donate</h2>
            <p className="mt-3 text-stone">
              Help bring clean power to places that need it. Ask us for the payment link on WhatsApp, or pay by bank
              transfer or cheque.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <ButtonLink href={waLink("Hello, I would like to donate to the Power project. Please send me the payment link.")} variant="donate">
                Donate to Power
              </ButtonLink>
              <ButtonLink href="/donate#bank" variant="outline">Bank details</ButtonLink>
            </div>
          </article>

          <article id="projections" className="scroll-mt-28 flex flex-col rounded-[2rem] bg-water p-7 md:p-9">
            <ChartLine className="h-8 w-8 text-leaf" aria-hidden />
            <h2 className="display mt-4 text-4xl text-forest">Project projections</h2>
            <p className="mt-3 text-forest">
              The detailed project plan and financial projections will be shown here very soon.
            </p>
            <div className="mt-auto pt-8">
              <ButtonLink href={waLink("Hello, please send me the Power project projections.")} variant="outline">
                Ask for the projections
              </ButtonLink>
            </div>
          </article>
        </div>

        <article id="e-generator" className="shadow-card mt-6 grid scroll-mt-28 overflow-hidden rounded-[2rem] bg-paper-2 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[4/3] bg-white">
            <Image src={eGenerator.image} alt={eGenerator.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain p-6" />
          </div>
          <div className="flex flex-col justify-center p-7 md:p-12">
            <h2 className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">E-Generator</h2>
            <p className="mt-1 text-lg font-semibold text-leaf">{eGenerator.range} available</p>
            <p className="mt-4 max-w-[52ch] text-lg text-stone">
              A silent, battery-powered generator that replaces diesel. It takes over the moment the power goes, makes no
              fumes or noise, and charges from the grid or from solar panels.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/projects/e-generator">See the E-Generator</ButtonLink>
              <ButtonLink href={waLink("Hello, I would like a quote for the E-Generator.")} variant="outline">
                Ask for a quote
              </ButtonLink>
            </div>
          </div>
        </article>

        <p className="mt-10 max-w-[60ch] text-stone">
          Questions? Call or WhatsApp{" "}
          <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-forest underline decoration-leaf underline-offset-4">
            {site.phone}
          </a>
          .
        </p>
      </section>
    </>
  );
}
