import type { Metadata } from "next";
import { Clock, FileText, Phone, Truck } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { photo, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pharmacy and healthcare",
  description:
    "A licensed pharmacy in Mala, Kerala. Enquire with your prescription on WhatsApp or by phone and get medicines delivered to your door.",
  alternates: { canonical: "/healthcare" },
};

const steps = [
  { icon: FileText, t: "Send your prescription", d: "WhatsApp a clear photo of a valid prescription from your doctor, or call us with the items you need." },
  { icon: Phone, t: "We confirm your order", d: "The pharmacy checks the prescription and confirms what is available." },
  { icon: Truck, t: "Delivered to your door", d: "Your medicines are delivered to your doorstep." },
];

const categories = [
  "Multivitamins and minerals",
  "Zinc and immunity support",
  "Calcium and vitamin D",
  "Vitamin C",
  "Protein and sports nutrition",
  "Omega 3 and cod liver oil",
  "Hair, skin and nail vitamins",
  "Sleep support",
];

export default function HealthcarePage() {
  return (
    <>
      <PageHero
        title="Pharmacy and healthcare"
        intro="Approved and licensed under the Department of Drug Control, Government of Kerala. Medicines are not sold online: enquire with your prescription and we deliver to your doorstep."
        image={photo("1576091160550-2173dba999ef")}
        alt="A stethoscope beside a laptop on a desk"
      >
        <ButtonLink href={`${site.pharmacy.whatsappHref}?text=${encodeURIComponent("Hello, I would like to enquire about medicines. I will share my prescription.")}`}>
          Enquire on WhatsApp
        </ButtonLink>
        <ButtonLink href={site.pharmacy.phoneHref} variant="outline">
          Call {site.pharmacy.phone}
        </ButtonLink>
      </PageHero>

      <section className="bg-water">
        <div className="container-x py-20 md:py-28">
          <h2 data-reveal className="display max-w-[16ch] text-[clamp(2.6rem,5.5vw,4.6rem)] text-forest">How ordering works</h2>
          <ol data-reveal-stagger className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="lift rounded-[1.5rem] bg-paper-2 p-7">
                <div className="flex items-center justify-between">
                  <span className="display text-5xl text-leaf">{i + 1}</span>
                  <Icon className="h-6 w-6 text-forest" aria-hidden />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-forest">{t}</h3>
                <p className="mt-2 text-stone">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[62ch] text-stone">
            Orders for medicines are only accepted with a valid prescription from a medical practitioner.
          </p>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Vitamins and nutrition</h2>
            <p data-reveal className="mt-5 max-w-[46ch] text-stone">
              Ask about any of these, or send a custom enquiry for something not listed.
            </p>
            <ul data-reveal-stagger className="mt-8 flex flex-wrap gap-2">
              {categories.map((c) => (
                <li key={c} className="rounded-full border border-forest/20 bg-paper-2 px-4 py-2 font-medium text-forest">{c}</li>
              ))}
            </ul>
            <ButtonLink href={waLink("Hello, I would like to send a custom enquiry to the pharmacy.")} variant="outline" className="mt-8">
              Send a custom enquiry
            </ButtonLink>
          </div>
          <aside data-reveal className="shadow-card self-start rounded-[2rem] bg-forest p-8 text-paper md:p-10">
            <h2 data-reveal className="display text-4xl">Pharmacy contact</h2>
            <ul data-reveal-stagger className="mt-6 space-y-4">
              <li>
                <span className="block text-sm text-paper/60">Pharmacy phone and WhatsApp</span>
                <a href={site.pharmacy.phoneHref} className="text-lg font-semibold hover:text-lime">{site.pharmacy.phone}</a>
                <span className="text-paper/60"> or </span>
                <a href={site.pharmacy.phone2Href} className="text-lg font-semibold whitespace-nowrap hover:text-lime">{site.pharmacy.phone2}</a>
              </li>
              <li>
                <span className="block text-sm text-paper/60">Main line</span>
                <a href={site.phoneHref} className="text-lg font-semibold hover:text-lime">{site.phone}</a>
              </li>
              <li>
                <span className="block text-sm text-paper/60">Email</span>
                <a href={`mailto:${site.pharmacy.email}?subject=Pharmacy enquiry`} className="break-all text-lg font-semibold hover:text-lime">{site.pharmacy.email}</a>
              </li>
              <li className="flex gap-2.5 border-t border-paper/15 pt-4 text-paper/80">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-lime" aria-hidden />
                {site.pharmacy.hours}. Closed on Sundays.
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
