import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SimpleHero } from "@/components/SimpleHero";
import { BplForm } from "@/components/RegistrationForms";
import { REPLY_DAYS } from "@/lib/portal";
import { bplBenefits, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "BPL family registration",
  description: "Families below the poverty line can register for meals and essential food products at ₹24 (Except Transport and Taxes), for life, once their documents are verified.",
  alternates: { canonical: "/registration-portal/bpl-family" },
};

const needs = [
  "Ration card (yellow AAY or pink priority card), or a BPL or income certificate",
  "A mobile number we can call",
  "ID proof of the head of the family, if you have it",
];

export default function BplFamilyPage() {
  return (
    <>
      <SimpleHero
        title="BPL family registration"
        intro="Families below the poverty line can buy the full Food (Ready to Eat & Drink) package for just ₹24 (Except Transport and Taxes). Register online or through a participating local Christian church under the supervision of our authorised Group 4S (Ex-Military Teams) representatives. Once we've verified your documents, the support continues for life."
      />

      <section className="container-x grid gap-10 pb-20 md:pb-28 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)] lg:gap-14">
        <BplForm />
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.5rem] bg-forest p-7 text-paper">
            <p className="text-paper/75">After verification</p>
            <p className="display mt-1 text-5xl text-lime">₹24</p>
            <p className="mt-1 text-sm text-paper/75">(Except Transport and Taxes) for the full Food (Ready to Eat & Drink) package.</p>
            <ul className="mt-5 space-y-2 border-t border-paper/15 pt-5 text-sm">
              {bplBenefits.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.5rem] border border-line bg-paper-2 p-7">
            <h2 className="font-semibold text-forest">Keep these ready</h2>
            <ul className="mt-3 space-y-2.5">
              {needs.map((n) => (
                <li key={n} className="flex gap-2.5 text-stone">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                  {n}
                </li>
              ))}
            </ul>
            <h2 className="mt-6 font-semibold text-forest">How to register</h2>
            <p className="mt-2 text-stone">
              Register online or through a participating local Christian church under the supervision of our authorised Group 4S (Ex-Military Teams) representatives. Questions? Call or WhatsApp{" "}
              <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-forest underline decoration-leaf underline-offset-4">
                {site.phone}
              </a>
              .
            </p>
            <h2 className="mt-6 font-semibold text-forest">What happens next</h2>
            <p className="mt-2 text-stone">Our team checks your documents and calls you within {REPLY_DAYS} days.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
