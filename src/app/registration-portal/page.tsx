import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { VendorButtons } from "@/components/VendorButtons";
import { registrations } from "@/lib/site";
import { getOpenTenders } from "@/lib/server/data";
import { ADVISORY_FEE_NOTE, MAX_UPLOAD_MB, REPLY_DAYS, formatDate, productCategories } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Tender registration portal",
  description:
    "Register as a vendor with Maliakkal Groups and apply for tenders: Food (Ready to Eat & Drink) from FPO (Farmer Producer Organisations), raw materials for Foods (Ready to Cook), and electricity, water, land, vehicles, machinery and more. FPO (Farmer Producer Organisations), companies, firms and individuals welcome.",
  alternates: { canonical: "/registration-portal" },
};

const steps = [
  ["Create an account", "With your name, mobile number and email."],
  ["Complete your registration", "Organisation or Farmer Producer Organisation (FPO), team, qualification and biodata, two referees, GST and your documents."],
  ["Apply for tenders", "Give your offer, time to finish and EMD or bank guarantee. Payment is by purchase order with 100% inland LC."],
  ["Hear from us in 5 days", `We contact you within ${REPLY_DAYS} days by telephone, WhatsApp, email or post.`],
];

const needs = [
  "Profile photo",
  "Biodata or CV, and qualification details",
  "Farmer Producer Organisation (FPO), company or society registration certificate",
  "GST certificate and PAN",
  "Contact details and team name",
  "Two referees with phone numbers",
  "Your tender experience, as a fresher or experienced",
  "Ability to furnish an EMD or bank guarantee",
];

export default function RegistrationPortalPage() {
  return (
    <>
      <PageHero
        title="Tender registration portal"
        intro="We buy our Food (Ready to Eat & Drink) products from FPO (Farmer Producer Organisations), raw material for Foods (Ready to Cook) also from FPO, and electricity, water, land, vehicles, machinery and other needs from registered vendors. Register once online, then apply for any open tender."
        image="/images/site/registration.jpg"
        alt="Illustration of two people shaking hands"
      >
        <VendorButtons page="portal" />
      </PageHero>

      <section className="container-x">
        <div className="flex flex-col gap-5 rounded-[1.5rem] bg-forest p-7 text-paper md:flex-row md:items-center md:justify-between md:p-9">
          <div>
            <h2 className="display text-3xl text-lime">Farmer Producer Organisations come first</h2>
            <p className="mt-2 max-w-[60ch] text-paper/80">
              FPO (Farmer Producer Organisations) are at the heart of how we buy food. Choose &lsquo;Farmer Producer Organisation (FPO)&rsquo; when you
              register. New FPO (Farmer Producer Organisations) are welcome.
            </p>
          </div>
          <ButtonLink href="/fpos" variant="light" className="shrink-0">For FPO (Farmer Producer Organisations)</ButtonLink>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">How it works</h2>
        <ol data-reveal-stagger className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="lift rounded-[1.5rem] bg-paper-2 p-7">
              <span className="display text-5xl text-leaf">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold text-forest">{t}</h3>
              <p className="mt-2 text-stone">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-water">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Keep these ready</h2>
            <p data-reveal className="mt-5 max-w-[46ch] text-stone">
              You can save your registration and finish it later. Documents can be PDF, JPG, PNG or WebP, up to{" "}
              {MAX_UPLOAD_MB} MB each.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/register">Start registering</ButtonLink>
              <ButtonLink href="/tenders" variant="outline">See open tenders</ButtonLink>
            </div>
          </div>
          <ul data-reveal-stagger className="grid gap-3 sm:grid-cols-2">
            {needs.map((n) => (
              <li key={n} className="flex gap-3 rounded-2xl bg-paper-2 p-4 text-forest">
                <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Open tenders</h2>
          <ButtonLink href="/tenders" variant="outline">All tenders</ButtonLink>
        </div>
        <Suspense fallback={<p className="mt-6 text-stone">Loading tenders…</p>}>
          <OpenTenders />
        </Suspense>
      </section>

      <section id="registrations" className="scroll-mt-28 bg-paper-2">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Other registrations</h2>
          <p className="mt-5 max-w-[60ch] text-lg text-stone">Not a vendor? These registrations have their own forms.</p>
          <ul data-reveal-stagger className="mt-10 grid gap-6 md:grid-cols-2">
            {registrations.map((r) => (
              <li key={r.name} className="shadow-card flex flex-col rounded-[1.5rem] border border-line bg-paper p-8">
                <h3 className="display text-3xl text-forest">{r.name}</h3>
                {r.fee ? (
                  <>
                    <p className="display mt-4 text-5xl text-leaf">{r.fee}</p>
                    <p className="mt-1 font-semibold text-leaf">{ADVISORY_FEE_NOTE}</p>
                    <p className="mt-1 text-sm text-stone">{r.note}</p>
                  </>
                ) : null}
                <p className="mt-5 text-stone">{r.text}</p>
                <div className="mt-auto pt-8">
                  <ButtonLink href={r.href}>Register: {r.short}</ButtonLink>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[70ch] text-sm text-stone">
            The Advisory Board fee is paid online or by bank transfer after we confirm your application.
          </p>
        </div>
      </section>

    </>
  );
}

async function OpenTenders() {
  // Rendered per request (from the cache), so building the site never needs the database.
  await connection();
  const open = await getOpenTenders().catch((err) => {
    console.error("[tenders] could not load:", err);
    return null;
  });
  if (!open) return <p className="mt-6 rounded-[1.5rem] bg-paper-2 p-6 text-forest">Tenders couldn&apos;t load just now. Please refresh in a moment.</p>;
  if (!open.length) {
    return (
      <p className="mt-6 max-w-[60ch] rounded-[1.5rem] bg-paper-2 p-6 text-forest">
        No tenders are open right now. Register now so you&apos;re ready when the next one opens.
      </p>
    );
  }
  return (
    <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {open.slice(0, 6).map((t) => (
        <li key={t.id}>
          <Link href={`/tenders/${encodeURIComponent(t.referenceNo)}`} className="lift group block h-full rounded-[1.5rem] border border-line bg-paper-2 p-6">
            <span className="text-sm text-stone">{t.referenceNo} · {productCategories[t.category]}</span>
            <span className="mt-1 block text-lg font-semibold text-forest group-hover:text-leaf">{t.title}</span>
            <span className="mt-2 block text-sm text-stone">Closes {formatDate(t.closingDate)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
