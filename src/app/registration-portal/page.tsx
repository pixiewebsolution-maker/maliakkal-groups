import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { registrations, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Registration portal",
  description:
    "Active registrations: the Advisory Board, the Water Project, and franchise or distributor partnerships.",
  alternates: { canonical: "/registration-portal" },
};

export default function RegistrationPortalPage() {
  return (
    <>
      <PageHero
        title="Registration portal"
        intro="Guide our work on the Advisory Board, produce and sell clean water, or open a Janamithra outlet in your town. Every application is reviewed by our team."
        image="/images/site/registration.jpg"
        alt="Illustration of partners shaking hands"
      >
        <ButtonLink href="#registrations">See registrations</ButtonLink>
        <ButtonLink href="/downloads" variant="outline">Partner documents</ButtonLink>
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

      <section className="container-x py-20 md:py-28">
        <div className="shadow-card flex flex-col gap-6 rounded-[2rem] bg-forest p-8 text-paper md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 data-reveal className="display text-[clamp(2.2rem,4.5vw,3.6rem)]">Partner documents</h2>
            <p className="mt-3 max-w-[52ch] text-paper/80">
              Agreements, project reports and presentations for registered partners.
            </p>
          </div>
          <ButtonLink href="/downloads" variant="light" className="shrink-0">
            Go to downloads
          </ButtonLink>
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
