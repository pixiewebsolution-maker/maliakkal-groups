import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { SimpleHero } from "@/components/SimpleHero";
import { filterFaqs, homeFaqs, moreFaqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Questions and answers",
  description:
    "Answers about Maliakkal Groups, donations, registrations, the Water Filter Plant, the pharmacy, careers and accounts.",
  alternates: { canonical: "/faq" },
};

const groups = [
  { id: "general", title: "About us", items: homeFaqs },
  { id: "shopping", title: "Shopping and Janamithra", items: moreFaqs.shopping },
  { id: "payments", title: "Payments and fees", items: moreFaqs.payments },
  { id: "water-filter-plant", title: "Water Filter Plant", items: filterFaqs },
  { id: "healthcare", title: "Pharmacy", items: moreFaqs.healthcare },
  { id: "careers", title: "Careers", items: moreFaqs.careers },
  { id: "accounts", title: "Accounts", items: moreFaqs.accounts },
];

export default function FaqPage() {
  return (
    <>
      <SimpleHero
        title="Questions and answers"
        intro={<p>Short answers to the questions we hear most. If yours is not here, ask us on WhatsApp.</p>}
      >
        <ButtonLink href={site.whatsappHref}>Ask on WhatsApp</ButtonLink>
      </SimpleHero>

      <div className="container-x pb-24">
        <nav aria-label="Topics" className="mb-14">
          <ul data-reveal-stagger className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex rounded-full border border-forest/15 bg-paper-2 px-4 py-2 font-semibold text-forest hover:border-leaf"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-16">
          {groups.map((g) => (
            <section key={g.id} id={g.id} className="grid scroll-mt-28 gap-6 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
              <h2 data-reveal className="display text-[clamp(2.2rem,4vw,3.4rem)] text-forest">{g.title}</h2>
              <Faq items={g.items} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
