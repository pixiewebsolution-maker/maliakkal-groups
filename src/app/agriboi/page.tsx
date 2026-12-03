import type { Metadata } from "next";
import Image from "next/image";
import { Check, Download } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "AGRIBOI",
  description:
    "AgriBOI: iBOI agro and organic farming, the AgriBOI FMCG supply chain and the Wednesday Market, through Food & Agri Mall 24.",
  alternates: { canonical: "/agriboi" },
};

const points = [
  "Organic crop cultivation and traditional farming practices",
  "Farm inputs and seedlings through Food & Agri Mall 24",
  "The AgriBOI FMCG supply chain, from farm to shop",
  "The Wednesday Market for local produce",
];

export default function AgriboiPage() {
  return (
    <>
      <PageHero
        title="AGRIBOI"
        intro="iBOI Agro and Organic Farming. We help farmers grow organically, reach buyers directly through Food & Agri Mall 24 and the Wednesday Market, and keep more of the price for the people who grow our food."
        image="/images/site/agriculture-tea.jpg"
        alt="Rows of green crops on a farm"
      >
        <ButtonLink href={waLink("Hello, I would like to know about AgriBOI agro and organic products.")}>
          Ask about AgriBOI
        </ButtonLink>
        <ButtonLink href="/divisions#food-agri-mall-24" variant="outline">
          About Food & Agri Mall 24
        </ButtonLink>
      </PageHero>

      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">What AgriBOI does</h2>
            <ul data-reveal-stagger className="mt-8 space-y-4">
              {points.map((p) => (
                <li key={p} className="flex gap-3 text-lg">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="zoom" className="shadow-card relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src="/images/site/forest-roots.jpg" alt="Moss-covered tree roots in a green forest" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Project documents</h2>
        <ul data-reveal-stagger className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            { t: "AgriBOI FMCG project report", d: "Updated 10 March 2023. PDF, 2.7 MB", f: "/assets/agriboi-fmcg-project-report-2023-03-10.pdf" },
            { t: "Wednesday Market presentation", d: "PowerPoint, 15.6 MB", f: "/assets/wednesday-market-presentation.pptx" },
          ].map((d) => (
            <li key={d.f} className="lift flex items-center justify-between gap-4 rounded-[1.5rem] bg-paper-2 p-6">
              <span>
                <span className="block text-lg font-semibold text-forest">{d.t}</span>
                <span className="text-sm text-stone">{d.d}</span>
              </span>
              <a
                href={d.f}
                download
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-forest px-4 py-2 text-sm font-semibold text-forest hover:bg-forest hover:text-paper"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
