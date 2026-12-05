import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { moreFaqs, site, waLink } from "@/lib/site";
import { MAX_UPLOAD_MB, REPLY_DAYS } from "@/lib/portal";
import { KisanKiJawan } from "@/components/KisanKiJawan";
import { TenderTracks } from "@/components/TenderTracks";

export const metadata: Metadata = {
  title: "Farmer Producer Organisations (FPOs)",
  description:
    "FPOs are at the heart of Maliakkal Groups. We buy food products from Farmer Producer Organisations at the production cost plus a 50% profit margin for the producer, paid securely through a Letter of Credit (LC).",
  alternates: { canonical: "/fpos" },
};

/** How we buy from FPOs. */
const terms: [string, string, string][] = [
  ["Cost + 50%", "Product procurement", "We buy food products at the production cost plus a 50% profit margin for the producer."],
  ["Food only", "Eligible products", "We buy only food items from FPOs."],
  ["LC", "Payment security", "Every purchase is paid securely through a Letter of Credit (LC)."],
];

const why: [string, string][] = [
  ["Sell straight to us", "No middlemen between your farmers and our Food and Foods range, so more of the price stays with the people who grow it."],
  ["One Nation One Price", "We sell at the same fair price in every state, so we buy steadily from farmers' groups across India."],
  ["A fair margin", "The production cost plus a 50% profit margin for the producer, paid securely through a Letter of Credit (LC)."],
  ["New FPOs welcome", "No tender experience needed: choose 'Fresher' when you register. GST is optional when you register."],
  ["Help to grow organically", "Through AgriBOI: organic farming practices, farm inputs and seedlings, and the Wednesday Market for local produce."],
  ["A reply within 5 days", `We review every FPO registration and contact you within ${REPLY_DAYS} days by telephone, WhatsApp, email or post.`],
];

const supply = ["Rice and other grains", "Wheat and millets", "Pulses", "Spices", "Vegetables and fruit", "Jackfruit", "Coconut oil", "Herbs"];

const steps: [string, string][] = [
  ["Create an account", "With your name, mobile number and email."],
  ["Register your FPO", "Choose 'Farmer Producer Organisation (FPO)' as your type. Add your FPO's registration number, number of farmer members, team and contact person."],
  ["Upload your documents", `Your FPO registration certificate, the contact person's photo and biodata, and GST and PAN if you have them. PDF, JPG or PNG, up to ${MAX_UPLOAD_MB} MB each.`],
  ["Apply for open tenders", "Give your offer and time to finish. Each tender says if an EMD or bank guarantee is needed."],
];

export default function FposPage() {
  return (
    <>
      <PageHero
        title="Farmer Producer Organisations"
        intro="FPOs are at the heart of our work. We buy food straight from farmers' groups for Food and Foods, at the production cost plus a 50% profit margin for the producer, paid securely through a Letter of Credit (LC)."
        image="/images/site/foods-ready-to-cook-range.webp"
        alt="Bowls of grains, millets and rice, a basket of fresh vegetables, and a plate of dried fruit slices"
      >
        <ButtonLink href="/register">Register your FPO</ButtonLink>
        <ButtonLink href="/tenders" variant="outline">See open tenders</ButtonLink>
      </PageHero>

      <section className="container-x pb-16 md:pb-20">
        <h2 className="sr-only">How we buy from FPOs</h2>
        <dl data-reveal-stagger className="grid gap-4 md:grid-cols-3">
          {terms.map(([v, t, d]) => (
            <div key={t} className="flex flex-col-reverse justify-end gap-2 rounded-[1.5rem] border border-line bg-paper-2 p-7">
              <dd className="text-stone">{d}</dd>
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
          <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)]">Why FPOs work with us</h2>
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
          <div data-reveal="zoom" className="shadow-card relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:aspect-auto">
            <Image src="/images/site/agriculture-tea.jpg" alt="Rows of green crops on a farm" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">What FPOs can supply</h2>
            <p data-reveal className="mt-5 max-w-[52ch] text-lg text-stone">
              Only food items. Choose &lsquo;Edible products&rsquo; and what your members grow or make when you register,
              and we&apos;ll tell you when a matching tender opens.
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

      <TenderTracks />

      <section className="bg-paper-2">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">How to register your FPO</h2>
          <ol data-reveal-stagger className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="lift rounded-[1.5rem] bg-paper p-7">
                <span className="display text-5xl text-leaf">{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-forest">{t}</h3>
                <p className="mt-2 text-stone">{d}</p>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/register">Register your FPO</ButtonLink>
            <ButtonLink href={waLink("Hello, we are an FPO and would like to supply Maliakkal Groups.")} variant="outline">
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">FPO questions</h2>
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
