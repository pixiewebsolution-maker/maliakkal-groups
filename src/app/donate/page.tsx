import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Clock, ShieldCheck, Smartphone } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { bankDetailsFile, photo, site, waLink, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support clean water, fair food and care for deserving families. Donations are tax exempt under Section 80G.",
  alternates: { canonical: "/donate" },
};

const promises = [
  { icon: BadgeCheck, t: "Genuine products", d: "Products are quality checked, with WHO-GMP and ICMR certification where it applies." },
  { icon: ShieldCheck, t: "Secure payments", d: "Every payment goes through a trusted, protected channel." },
  { icon: Smartphone, t: "Simple to use", d: "Most of our services can be used online, from your phone." },
  { icon: Clock, t: "Quick response", d: `Customer care is open 24×7 on ${site.phone}.` },
];

export default function DonatePage() {
  return (
    <>
      <section className="container-x pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="shadow-card unveil relative isolate overflow-hidden rounded-[2rem] bg-forest">
          <Image
            src={img(photo("1532629345422-7515f3d16bb6"), 1800)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover opacity-50"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/70 to-transparent" />
          <div className="max-w-2xl p-8 py-16 md:p-16 md:py-24">
            <h1 className="rise display text-[clamp(3.5rem,10vw,8rem)] leading-[0.85] text-paper">Help others</h1>
            <p className="rise-1 mt-6 max-w-[48ch] text-lg text-paper/85">
              Your gift helps us serve the community that truly deserves it, in healthcare, agriculture, clean water
              and more. Donations are tax exempt under Section 80G.
            </p>
            <div className="rise-2 mt-8 flex flex-wrap gap-3">
              <ButtonLink href={waLink("Hello, I would like to make a donation. Please send me the payment link.")} variant="donate" className="px-8 py-4 text-lg">
                Donate online
              </ButtonLink>
              <ButtonLink href="#bank" variant="outline-light" className="px-8 py-4 text-lg">
                Pay by bank or cheque
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-6 lg:grid-cols-3">
          <article data-reveal className="lift rounded-[1.5rem] bg-paper-2 p-8">
            <h2 data-reveal className="display text-3xl text-forest">Online</h2>
            <p className="mt-3 text-stone">Debit card, credit card, net banking, UPI or wallet.</p>
            <p className="mt-3 text-stone">Scan with any UPI app (BHIM, Google Pay, PhonePe, Paytm), or message us on WhatsApp for a payment link.</p>
            <div className="mt-5 w-44 overflow-hidden rounded-2xl border border-line bg-white p-2">
              <Image
                src="/images/site/upi-qr.png"
                alt="UPI QR code for Best Organization Service Society of India"
                width={760}
                height={760}
                sizes="176px"
                className="h-auto w-full"
              />
            </div>
          </article>
          <article id="bank" data-reveal className="lift scroll-mt-28 rounded-[1.5rem] bg-paper-2 p-8">
            <h2 data-reveal className="display text-3xl text-forest">Bank transfer</h2>
            <p className="mt-3 text-stone">NEFT, RTGS or IMPS to our Axis Bank account.</p>
            <a
              href={bankDetailsFile.file}
              download
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-leaf"
            >
              Download bank details
              <span className="text-sm font-normal text-paper/70">PDF, {bankDetailsFile.size}</span>
            </a>
          </article>
          <article data-reveal className="lift rounded-[1.5rem] bg-paper-2 p-8">
            <h2 data-reveal className="display text-3xl text-forest">Cheque or DD</h2>
            <p className="mt-3 text-stone">
              Make it payable to <span className="font-semibold text-forest">{site.payee}</span>, payable at{" "}
              {site.payableAt}.
            </p>
          </article>
        </div>
        <p className="mt-6 text-stone">
          Questions about a payment? WhatsApp{" "}
          <a href={site.whatsappHref} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
            {site.whatsapp}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </section>

      <section className="bg-forest text-paper">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.6rem,5.5vw,4.6rem)]">Where your gift goes</h2>
            <p data-reveal className="mt-6 max-w-[50ch] text-lg text-paper/80">
              We serve the deserving community and support development in healthcare, agriculture, tourism,
              infrastructure, renewable energy and resources, in India and abroad, to improve the livelihood of
              common people.
            </p>
            <p className="mt-6 inline-flex rounded-full border border-lime/40 px-4 py-2 text-lime">
              Approved under Sections 12A and 80G of the Income Tax Act, 1961
            </p>
          </div>
          <ul data-reveal-stagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {promises.map(({ icon: Icon, t, d }) => (
              <li key={t}>
                <Icon className="h-7 w-7 text-lime" aria-hidden />
                <h3 className="display mt-4 text-3xl">{t}</h3>
                <p className="mt-2 text-paper/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
