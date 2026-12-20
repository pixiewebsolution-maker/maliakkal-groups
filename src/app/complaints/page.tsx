import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { ComplaintForm } from "@/components/ComplaintForms";
import { SimpleHero } from "@/components/SimpleHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Complaint Cell",
  description: "Send a complaint about an order, payment, tender or registration. You get a complaint number and can check its current stage online.",
  alternates: { canonical: "/complaints" },
};

// The 48 hours and 30 days are the same promise as on the Terms page.
const steps: [string, string][] = [
  ["Send your complaint", "You get a complaint number straight away."],
  ["We contact you", "Within 48 hours, on the mobile number you give."],
  ["We put it right", "We aim to resolve every complaint within 30 days."],
];

export default function ComplaintsPage() {
  return (
    <>
      <SimpleHero
        title="Complaint Cell"
        intro="For customers, vendors and anyone else. Tell us about a problem with an order, a payment, a tender, a registration or anything else. No need to call."
      >
        <ButtonLink href="/track" variant="outline">Check a complaint you sent</ButtonLink>
      </SimpleHero>
      <section className="container-x grid gap-10 pb-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:gap-16">
        <ComplaintForm />
        <aside className="space-y-8 self-start">
          <div>
            <h2 className="display text-3xl text-forest">What happens next</h2>
            <ol className="mt-5 space-y-5">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="display grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime text-xl text-forest" aria-hidden>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-forest">{t}</span>
                    <span className="text-stone">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="display text-3xl text-forest">Prefer to call?</h2>
            <p className="mt-2 text-stone">
              We are ready to help 24×7 on{" "}
              <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-forest underline decoration-leaf decoration-2 underline-offset-4">
                {site.phone}
              </a>
              .
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
