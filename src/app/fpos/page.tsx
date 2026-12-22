import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { FarmPhotos } from "@/components/FarmPhotos";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { moreFaqs, sectors, site, waLink } from "@/lib/site";
import { MAX_UPLOAD_MB, REPLY_DAYS, foodProducts, tenderTracks } from "@/lib/portal";
import { KisanKiJawan } from "@/components/KisanKiJawan";
import { TenderTracks } from "@/components/TenderTracks";
import { FpoSignUp } from "@/components/FpoSignUp";

export const metadata: Metadata = {
  title: "FPO (Farmer Producer Organisations)",
  description:
    "FPO (Farmer Producer Organisations) are at the heart of Maliakkal Groups. We buy food products from Farmer Producer Organisations at the production cost plus a 50% profit margin for the producer, paid securely through a Letter of Credit (LC).",
  alternates: { canonical: "/fpos" },
};

/** How we buy from FPO (Farmer Producer Organisations). */
const terms: [string, string, string][] = [
  ["Cost + 50%", "One Nation One Price (Except Transport and Taxes)", ""],
  ["Food & Foods", "Eligible products", "Raw materials for our Food (Ready to Eat & Drink) products, and raw material for Foods (Ready to Cook). Each has its own tender, and both are only for Farmer Producer Organisations (FPO)."],
  ["LC", "Secure payment", "100% payment secured through an Inland Letter of Credit (LC) issued by our bank, subject to the agreed banking terms."],
];

const why: [string, string][] = [
  ["Sell straight to us", "No middlemen between your farmers and our Food (Ready to Eat & Drink) & Foods (Ready to Cook) range, so more of the price stays with the people who grow it."],
  ["One Nation One Price (Except Transport and Taxes)", "We sell at the same fair price in every state, so we buy steadily from farmers' groups across India."],
  ["A fair margin", "The production cost plus a 50% profit margin for the producer, paid securely through a Letter of Credit (LC)."],
  ["New FPO (Farmer Producer Organisations) are welcome worldwide", "No tender experience needed: choose 'Fresher' when you register."],
  ["Help to grow organically", "Through AgriBOI: organic farming practices, farm inputs and seedlings, and the Wednesday Market for local produce."],
  ["A reply within 5 days", `We review every registration and contact you within ${REPLY_DAYS} days by telephone, WhatsApp, email or post.`],
];

const supply = [...foodProducts, "Raw material for Foods (Ready to Cook): millets and pulses, rice, vegetables and fruits"];

const steps: [string, string][] = [
  ["Create an account", "With your name, mobile number and email."],
  ["Register your organisation", "Choose 'Farmer Producer Organisation (FPO)' as your type. Add its registration number, number of farmer members, team and contact person."],
  ["Upload your documents", `Your Farmer Producer Organisation (FPO) registration certificate, the contact person's photo and biodata, your GST certificate and PAN. PDF, JPG or PNG, up to ${MAX_UPLOAD_MB} MB each.`],
  ["Apply for open tenders", "Give your offer and time to finish. Each tender says if an EMD or bank guarantee is needed."],
];

export default function FposPage() {
  return (
    <>
      <PageHero
        title={
          <>
            <span className="block text-[0.34em] leading-none text-leaf">Only</span>
            Farmer Producer Organisations <span className="text-[0.55em] whitespace-nowrap text-leaf">(FPO)</span>
          </>
        }
        intro="We work only with FPO (Farmer Producer Organisations). They are at the heart of our work. We buy food straight from farmers' groups for Food (Ready to Eat & Drink) & Foods (Ready to Cook), at the production cost plus a 50% profit margin for the producer, paid securely through a Letter of Credit (LC)."
        image={sectors[0].image}
        alt={sectors[0].alt}
      >
        <ButtonLink href="#register" plain>For registering your Farmer Producer Organisation (FPO) click here</ButtonLink>
        <ButtonLink href="/tenders" variant="outline">See open tenders</ButtonLink>
      </PageHero>

      <section className="container-x pb-16 md:pb-20">
        <h2 className="sr-only">How we buy from FPO (Farmer Producer Organisations)</h2>
        <dl data-reveal-stagger className="grid gap-4 md:grid-cols-3">
          {terms.map(([v, t, d]) => (
            <div key={t} className="flex flex-col-reverse justify-end gap-2 rounded-[1.5rem] border border-line bg-paper-2 p-7">
              {d ? <dd className="text-stone">{d}</dd> : null}
              <dt>
                <span className="display block text-5xl text-leaf">{v}</span>
                <span className="mt-1 block text-lg font-semibold text-forest">{t}</span>
              </dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)]">Why FPO (Farmer Producer Organisations) work with us</h2>
          <ul data-reveal-stagger className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {why.map(([t, d]) => (
              <li key={t}>
                <Check className="h-6 w-6 text-lime" aria-hidden />
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-1.5 text-paper/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-reveal="zoom" className="shadow-card relative aspect-[4/3] self-center overflow-hidden rounded-[2rem]">
            <FarmPhotos />
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">What FPO (Farmer Producer Organisations) can supply</h2>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">
              Our Food (Ready to Eat & Drink) products, through the{" "}
              <Link href={tenderTracks.fpo.href} className="font-semibold underline decoration-leaf underline-offset-4">Food (FPO) tender</Link>
              , and raw material for Foods (Ready to Cook), through the{" "}
              <Link href={tenderTracks.foods.href} className="font-semibold underline decoration-leaf underline-offset-4">Foods (FPO) tender</Link>
              . Choose them under &lsquo;What you supply&rsquo; when you register, and we&apos;ll tell you when a matching tender opens.
            </p>
            <ul data-reveal-stagger className="mt-8 flex flex-wrap gap-2">
              {supply.map((s) => (
                <li key={s} className="rounded-full border border-forest/20 bg-paper-2 px-4 py-2 font-medium text-forest">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <KisanKiJawan />

      <TenderTracks only={["fpo", "foods"]} />

      {/* The sign-up form is here, so the FPO details and registering are one page. */}
      <section id="register" className="scroll-mt-28 bg-paper-2">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">How to register your Farmer Producer Organisation (FPO)</h2>
          <ol data-reveal-stagger className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="lift rounded-[1.5rem] bg-paper p-7">
                <span className="display text-5xl text-leaf">{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-forest">{t}</h3>
                <p className="mt-2 text-stone">{d}</p>
              </li>
            ))}
          </ol>
          <div className="shadow-card mt-10 grid gap-8 rounded-[2rem] bg-paper p-7 md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div>
              <h3 className="display text-[clamp(2rem,3.2vw,2.8rem)] text-forest">Create your account</h3>
              <p className="mt-3 max-w-[40ch] text-stone">
                Step 1. Then complete your registration: your Farmer Producer Organisation (FPO), team, qualification, two
                referees and documents.
              </p>
            </div>
            <FpoSignUp />
          </div>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={waLink("Hello, we are a Farmer Producer Organisation (FPO) and would like to supply Maliakkal Groups.")} variant="outline">
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">Farmer Producer Organisation (FPO) questions</h2>
          <p className="mt-5 max-w-[40ch] text-stone">
            Something else? Call or WhatsApp{" "}
            <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-forest underline decoration-leaf underline-offset-4">
              {site.phone}
            </a>
            .
          </p>
        </div>
        <Faq items={moreFaqs.fpos} />
      </section>
    </>
  );
}
