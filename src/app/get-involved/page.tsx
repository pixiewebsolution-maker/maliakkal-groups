import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { downloads, photo, registrations, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Register for the Advisory Board or the Water Project, open a Janamithra outlet, and request partner documents.",
  alternates: { canonical: "/get-involved" },
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        title="Get involved"
        intro="Guide our work on the Advisory Board, produce and sell clean water, or open a Janamithra outlet in your town. Every application is reviewed by our team."
        image={photo("1605000797499-95a51c5269ae")}
        alt="Farm workers carrying crates across a green field"
      >
        <ButtonLink href="#registrations">See registrations</ButtonLink>
        <ButtonLink href="#downloads" variant="outline">Partner documents</ButtonLink>
      </PageHero>

      <section id="registrations" className="scroll-mt-28 bg-paper-2">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Active registrations</h2>
          <ul data-reveal-stagger className="mt-12 grid gap-6 lg:grid-cols-3">
            {registrations.map((r) => (
              <li key={r.name} className="shadow-card flex flex-col rounded-[1.5rem] border border-line bg-paper p-8">
                <h3 className="display text-3xl text-forest">{r.name}</h3>
                <p className="display mt-4 text-5xl text-leaf">{r.fee}</p>
                <p className="mt-1 text-sm text-stone">{r.note}</p>
                <p className="mt-5 text-stone">{r.text}</p>
                <div className="mt-auto pt-8">
                  <ButtonLink href={waLink(`Hello, I would like to register: ${r.name}.`)}>Register on WhatsApp</ButtonLink>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[70ch] text-sm text-stone">
            Registration fees are paid online or by bank transfer after we confirm your application. Terms and
            conditions are shared with you before you pay.
          </p>
        </div>
      </section>

      <section id="downloads" className="container-x scroll-mt-28 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Partner documents</h2>
            <p data-reveal className="mt-6 max-w-[44ch] text-lg text-stone">
              Use these documents only after you receive an intimation from us. Downloading, using or copying them
              without our approval is not allowed.
            </p>
            <div className="mt-8 rounded-[1.5rem] border-2 border-saffron/60 bg-saffron/8 p-6">
              <p className="font-semibold text-forest">Do not alter agreements</p>
              <p className="mt-2 text-stone">
                Fill in only the required details. Changing the wording of any agreement without permission from the
                concerned authority can lead to legal action.
              </p>
            </div>
          </div>
          <ul data-reveal-stagger className="divide-y divide-line border-y border-line">
            {downloads.map((d) => (
              <li key={d.name} className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                  <span>
                    <span className="font-medium text-forest">{d.name}</span>
                    <span className="mt-0.5 block text-sm text-stone">
                      {d.format}, {d.size}
                      {"warn" in d && d.warn ? " · do not alter" : ""}
                    </span>
                  </span>
                </span>
                <a
                  href={d.file}
                  download
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-forest px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-paper"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  Download
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="shadow-card flex flex-col gap-6 rounded-[2rem] bg-forest p-8 text-paper md:flex-row md:items-center md:justify-between md:p-14">
          <div>
            <h2 data-reveal className="display text-[clamp(2.2rem,4.5vw,3.6rem)]">Franchise checklist</h2>
            <p data-reveal className="mt-3 max-w-[56ch] text-paper/75">
              Service providers, franchisees, distributors and joint-venture partners start by sending the checklist.
              We review it and call you back.
            </p>
          </div>
          <ButtonLink href={waLink("Hello, I would like to submit the franchise / distributor checklist.")} variant="light" className="shrink-0">
            Start the checklist
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
