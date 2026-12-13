import type { ReactNode } from "react";
import { site } from "@/lib/site";

export type LegalSection = { title: string; body: ReactNode };

export const legalLink = "font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4";

/** The company's registered details, as every policy page ends with them. */
export function LegalContact() {
  return (
    <address className="not-italic">
      <strong className="block text-forest">{site.legalName}</strong>
      <span className="block">Trading as {site.name}</span>
      <span className="mt-2 block font-semibold text-forest">{site.address.label}</span>
      {site.address.lines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
      <span className="mt-2 block">
        Phone and WhatsApp:{" "}
        <a href={site.phoneHref} className={legalLink}>
          {site.phone}
        </a>
      </span>
      <span className="block">
        Office: <a href={site.landlineHref} className={legalLink}>{site.landline}</a>,{" "}
        <a href={site.mobileHref} className={legalLink}>{site.mobile}</a>
      </span>
      <span className="block">
        Email:{" "}
        <a href={`mailto:${site.email}`} className={legalLink}>
          {site.email}
        </a>
      </span>
      <span className="block">Open Monday to Saturday, 8 AM to 8 PM</span>
    </address>
  );
}

/** Plain reading layout for the privacy policy and terms. */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="container-x pt-10 pb-24 md:pt-16">
      <h1 className="rise display text-[clamp(3rem,8vw,6rem)] text-forest">{title}</h1>
      <p className="rise-1 mt-4 text-stone">Last updated {updated}</p>
      <div className="rise-2 mt-12 grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ol className="sticky top-28 space-y-2 border-l-2 border-line pl-5 text-stone">
            {sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#s${i + 1}`} className="hover:text-forest">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-[68ch] min-w-0 space-y-10 text-lg leading-relaxed text-ink/85 [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
          <div>{intro}</div>
          {sections.map((s, i) => (
            <section key={s.title} id={`s${i + 1}`} data-reveal className="scroll-mt-28">
              <h2 className="text-2xl font-semibold text-forest">
                {i + 1}. {s.title}
              </h2>
              <div className="mt-3 space-y-3">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
