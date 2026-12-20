import type { Metadata } from "next";
import Link from "next/link";
import { SimpleHero } from "@/components/SimpleHero";
import { TrackForm } from "@/components/ComplaintForms";

export const metadata: Metadata = {
  title: "Current Stage",
  description: "Check the current stage of your tender, registration or complaint with its number and your mobile number.",
  alternates: { canonical: "/track" },
};

const numbers: [string, string][] = [
  ["MG-REG", "Tender registration"],
  ["MG-BID", "Tender application"],
  ["MG-ADV", "Advisory Board registration"],
  ["MG-BPL", "BPL family registration"],
  ["MG-CMP", "Complaint"],
];

export default function TrackPage() {
  return (
    <>
      <SimpleHero
        title="Current Stage"
        intro="See how your tender, registration or complaint is going. Enter the number we gave you and the mobile number you used."
      />
      <section className="container-x grid gap-10 pb-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:gap-16">
        <TrackForm />
        <aside className="self-start">
          <h2 className="display text-3xl text-forest">Which number?</h2>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {numbers.map(([n, t]) => (
              <div key={n} className="flex justify-between gap-4 py-3">
                <dt className="text-stone">{t}</dt>
                <dd className="font-semibold whitespace-nowrap text-forest">{n}-…</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-stone">
            Applied for a tender?{" "}
            <Link href="/portal" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
              Log in
            </Link>{" "}
            to see everything in one place.
          </p>
        </aside>
      </section>
    </>
  );
}
