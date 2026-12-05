import type { Metadata } from "next";
import Link from "next/link";
import { ChartLine, HandCoins, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { site, waLink } from "@/lib/site";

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
              Take part in the Power project by buying shares. The share terms are being finalised, so tell us you&apos;re
              interested and we&apos;ll contact you as soon as they&apos;re ready.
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

        <p className="mt-10 max-w-[60ch] text-stone">
          Looking for a generator?{" "}
          <Link href="/projects/e-generator" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
            See the E-Generator
          </Link>
          , our silent battery generator that replaces diesel. Questions? Call or WhatsApp{" "}
          <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-forest underline decoration-leaf underline-offset-4">
            {site.phone}
          </a>
          .
        </p>
      </section>
    </>
  );
}
