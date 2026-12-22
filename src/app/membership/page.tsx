import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { SimpleHero } from "@/components/SimpleHero";
import { ButtonLink } from "@/components/Button";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Membership Includes Share Investment",
  description:
    "Individuals above 18 can become members of Maliakkal Groups by investing in shares. The proposed share value ranges from 1.24 paise to ₹1.24 lakh per share (Except Transport and Taxes). Up to 45% annual profit share, subject to actual profits.",
  alternates: { canonical: "/membership" },
};

/** Membership terms as given by Maliakkal Groups. Application forms and full terms are still being prepared. */
const facts: [string, string, string][] = [
  ["Eligibility", "18+", "Individuals above 18 can become members."],
  ["Membership", "Shares", "Instead of a membership fee, members buy shares."],
  ["Proposed share value", "1.24 paise to ₹1.24 lakh", "Per share (Except Transport and Taxes)."],
  ["Shareholders", "1,24,000", "Up to 1,24,000 individuals can invest, with no limit on the number of shares each person buys."],
  ["Payment methods", "Cheque or digital", "Pay by cheque or by digital payment."],
  ["Annual profit share", "Up to 45%", "Subject to actual profits."],
  ["Investment withdrawal", "45–90 days", "Send us a written request to withdraw your investment. Processing takes 45 to 90 days."],
];

export default function MembershipPage() {
  return (
    <>
      <SimpleHero
        title="Membership Includes Share Investment"
        intro="Become a member of Maliakkal Groups by buying shares, and share in the profits of the work that brings fair food, water and power to the people who need them most."
      />

      <section className="container-x pb-16 md:pb-20">
        <dl data-reveal-stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {facts.map(([t, v, d], i) => (
            <div
              key={t}
              className={`flex flex-col-reverse justify-end gap-2 rounded-[1.5rem] border border-line bg-paper-2 p-7 ${i === facts.length - 1 ? "sm:col-span-2 xl:col-span-3" : ""}`}
            >
              <dd className="text-stone">{d}</dd>
              <dt>
                <span className="block text-sm font-semibold text-stone">{t}</span>
                <span className="display mt-1 block text-4xl text-forest">{v}</span>
              </dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-forest p-8 text-paper md:flex-row md:items-center md:justify-between md:p-12">
          <div className="flex gap-4">
            <Clock className="mt-1 h-7 w-7 shrink-0 text-lime" aria-hidden />
            <div>
              <h2 className="display text-3xl md:text-4xl">Applications open soon</h2>
              <p className="mt-2 max-w-[56ch] text-paper/80">
                We&apos;re preparing the application form and the full terms and conditions. They&apos;ll be published on
                this page. Until then, call or WhatsApp {site.phone} with any questions.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href={waLink("Hello, I would like to know more about membership and share investment.")} variant="light">
              Ask on WhatsApp
            </ButtonLink>
            <ButtonLink href={site.phoneHref} variant="outline-light">Call us</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
