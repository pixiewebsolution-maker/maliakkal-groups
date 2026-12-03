import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SimpleHero } from "@/components/SimpleHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Feedback, suggestions and complaints",
  description: "Have a suggestion, feedback, a complaint or a question? Tell us and we will reply.",
  alternates: { canonical: "/feedback" },
};

export default function FeedbackPage() {
  return (
    <>
      <SimpleHero
        title="Tell us what you think"
        intro={
          <p>
            Have a suggestion, feedback, a complaint or a question? We read every message and use what you tell us to
            improve how we work.
          </p>
        }
      />
      <section className="container-x pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <ContactForm topics={["Feedback", "Suggestion", "Complaint", "Question"]} />
          <aside data-reveal className="space-y-8 self-start">
            <div>
              <h2 data-reveal className="display text-3xl text-forest">Prefer to call?</h2>
              <p className="mt-2 text-stone">
                Customer care is open 24×7 on{" "}
                <a
                  href={site.customerCareHref}
                  className="whitespace-nowrap font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4"
                >
                  {site.customerCare}
                </a>
                .
              </p>
            </div>
            <div>
              <h2 data-reveal className="display text-3xl text-forest">Making a complaint</h2>
              <p className="mt-2 text-stone">
                Include any order, registration or receipt number, and the date it happened, so we can look into it
                quickly.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
