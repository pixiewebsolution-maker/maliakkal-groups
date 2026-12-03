import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { SimpleHero } from "@/components/SimpleHero";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product registration and service",
  description:
    "Register your product warranty, sign up for annual maintenance at ₹4,999 including GST, or book a technician.",
  alternates: { canonical: "/service" },
};

type Action = { label: string; note?: string; ask: string };

const plans: { name: string; price?: string; text: string; actions: Action[]; dark?: boolean }[] = [
  {
    name: "Warranty registration and service",
    text: "Register your product so it is covered under the service warranty, then book free service whenever you need it.",
    actions: [
      { label: "Register a domestic warranty", ask: "Hello, I would like to register my product for the domestic service warranty." },
      { label: "Register an international warranty", ask: "Hello, I would like to register my product for the international service warranty." },
      { label: "Book a technician for free service", note: "Covered under service warranty", ask: "Hello, I would like to book a technician for free service under my warranty." },
      { label: "Submit an international warranty claim", ask: "Hello, I would like to submit a claim under the international warranty." },
    ],
  },
  {
    name: "Annual maintenance",
    price: "₹4,999",
    text: "A yearly contract, including GST, with 24×7 customer service and free, unlimited service for product defects. Damage caused from outside the product is not covered.",
    dark: true,
    actions: [
      { label: "Register for annual maintenance", ask: "Hello, I would like to register for annual maintenance (₹4,999 including GST)." },
      { label: "Book a technician", note: "Covered under annual maintenance", ask: "Hello, I would like to book a technician under my annual maintenance contract." },
    ],
  },
  {
    name: "Paid service",
    text: "No warranty or annual maintenance? Book a technician anyway. You pay only the actual cost of the visit and repair.",
    actions: [{ label: "Book a technician", ask: "Hello, I would like to book a technician for a paid service visit." }],
  },
];

export default function ServicePage() {
  return (
    <>
      <SimpleHero
        title="Product registration and service"
        intro={
          <p>
            Register your iBOI water generator, E-Generator or other product, choose the cover that suits you, and book a technician
            when you need one. Every request opens WhatsApp with the details filled in.
          </p>
        }
      />

      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`lift flex flex-col rounded-[2rem] p-8 md:p-9 ${p.dark ? "bg-forest text-paper" : "bg-paper-2"}`}
            >
              <h2 className={`display text-4xl ${p.dark ? "text-paper" : "text-forest"}`}>{p.name}</h2>
              {p.price ? (
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="display text-6xl text-lime">{p.price}</span>
                  <span className="text-paper/70">a year, incl. GST</span>
                </p>
              ) : null}
              <p className={`mt-4 ${p.dark ? "text-paper/80" : "text-stone"}`}>{p.text}</p>
              <ul className={`mt-7 divide-y border-t ${p.dark ? "divide-paper/15 border-paper/15" : "divide-line border-line"}`}>
                {p.actions.map((a) => (
                  <li key={a.label}>
                    <a
                      href={waLink(a.ask)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-between gap-4 py-4 font-semibold ${p.dark ? "hover:text-lime" : "text-forest hover:text-leaf"}`}
                    >
                      <span>
                        {a.label}
                        {a.note ? (
                          <span className={`block text-sm font-normal ${p.dark ? "text-paper/60" : "text-stone"}`}>{a.note}</span>
                        ) : null}
                      </span>
                      <span
                        aria-hidden
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-lg transition-transform group-hover:translate-x-0.5 ${p.dark ? "bg-paper/10 text-lime" : "bg-forest text-paper"}`}
                      >
                        ›
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal className="shadow-card mt-10 flex flex-col gap-4 rounded-[1.5rem] border border-line p-7 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[56ch] text-stone">
            Need help choosing? Customer care is open 24×7 on{" "}
            <a href={site.phoneHref} className="whitespace-nowrap font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
              {site.phone}
            </a>
            .
          </p>
          <ButtonLink href={site.whatsappHref} variant="outline" className="shrink-0">
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
