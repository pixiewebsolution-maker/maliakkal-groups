import type { Metadata } from "next";
import { Check, CircleAlert } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { SimpleHero } from "@/components/SimpleHero";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Jobs, training, internships and industrial visits with Maliakkal Groups. See current openings and how to apply.",
  alternates: { canonical: "/careers" },
};

const routes = [
  {
    t: "Employment enquiry",
    d: "Looking for a job with us? Tell us your qualification, experience and the kind of work you want.",
    fee: "Free",
    ask: "Hello, I would like to make an employment enquiry.",
  },
  {
    t: "Training and internship",
    d: "For students and recent graduates. You will need to send a scanned copy of the signed application form.",
    fee: "₹124 application fee, not refundable",
    ask: "Hello, I would like to apply for training or an internship. Please send me the application form.",
  },
  {
    t: "Industrial visit",
    d: "Colleges and institutions can request a visit to see how our projects and units work.",
    fee: "On request",
    ask: "Hello, our institution would like to request an industrial visit.",
  },
];

export default function CareersPage() {
  return (
    <>
      <SimpleHero
        title="Work with us"
        intro={
          <p>
            The Department of Human Resources handles jobs, training and internships across every Maliakkal venture.
            Check your details before you apply, because an application cannot be edited once it is sent.
          </p>
        }
      />

      <section className="container-x pb-16">
        <div className="flex gap-4 rounded-[1.5rem] border border-saffron/30 bg-saffron/8 p-6 md:p-7">
          <CircleAlert className="mt-0.5 h-6 w-6 shrink-0 text-saffron-2" aria-hidden />
          <div>
            <h2 data-reveal className="text-lg font-semibold text-forest">The careers portal is paused for now</h2>
            <p className="mt-1 text-stone">
              New applications are on hold. Message us on WhatsApp to ask when it reopens, or to check the status of
              an application you have already sent.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper-2">
        <div className="container-x grid gap-12 py-20 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 data-reveal className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Current openings</h2>
            <p data-reveal className="mt-5 max-w-[40ch] text-stone">Openings are listed here as they come up.</p>
          </div>
          <article data-reveal className="shadow-card rounded-[1.5rem] border border-line bg-paper p-7 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="display text-4xl text-forest">Pharmacist</h3>
                <p className="mt-1 text-stone">Pharmacy and healthcare</p>
              </div>
              <span className="rounded-full bg-line px-3.5 py-1.5 text-sm font-semibold text-stone">Applications closed</span>
            </div>
            <ul data-reveal-stagger className="mt-6 space-y-2.5">
              {[
                "D.Pharm or B.Pharm",
                "Registered with the Kerala Pharmacy Council (certificate released by any previous employer)",
                "Freshers welcome",
              ].map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 data-reveal className="display max-w-[18ch] text-[clamp(2.4rem,5vw,4rem)] text-forest">
          Did not find your role? Apply here
        </h2>
        <ul data-reveal-stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {routes.map((r) => (
            <li key={r.t} className="lift flex flex-col rounded-[1.5rem] bg-paper-2 p-7">
              <h3 className="display text-3xl text-forest">{r.t}</h3>
              <p className="mt-3 flex-1 text-stone">{r.d}</p>
              <p className="mt-5 font-semibold text-leaf">{r.fee}</p>
              <ButtonLink href={waLink(r.ask)} variant="outline" className="mt-5 w-fit">
                Ask on WhatsApp
              </ButtonLink>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-stone">
          For queries, email the Department of Human Resources at{" "}
          <a href="mailto:hr.bossofindia@gmail.com?subject=Careers" className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
            hr.bossofindia@gmail.com
          </a>{" "}
          or{" "}
          <a href={`mailto:${site.email}?subject=Careers`} className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </section>
    </>
  );
}
