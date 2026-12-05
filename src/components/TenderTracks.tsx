import { Check } from "lucide-react";
import { ButtonLink } from "./Button";
import { tenderTracks } from "@/lib/portal";

/** The two kinds of tender side by side, each linking to its own page and terms. */
export function TenderTracks({ className = "" }: { className?: string }) {
  const { fpo, others } = tenderTracks;
  return (
    <section aria-labelledby="tender-tracks" className={className}>
      <div className="container-x py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="tender-tracks" className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Tenders</h2>
          <p className="max-w-[46ch] text-stone">Two kinds of tender. Each has its own terms and conditions.</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col rounded-[2rem] bg-forest p-7 text-paper md:p-10">
            <h3 className="display text-[clamp(2rem,3.6vw,3rem)] leading-none text-lime">{fpo.name}</h3>
            <p className="mt-2 text-lg font-semibold">{fpo.sub}</p>
            <ul className="mt-6 space-y-2.5">
              {fpo.points.map(([t, d]) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden />
                  <span>
                    <strong className="font-semibold">{t}:</strong> <span className="text-paper/80">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <ButtonLink href={fpo.href} variant="light">See FPO tenders</ButtonLink>
              <ButtonLink href={`${fpo.href}#terms`} variant="outline-light">Terms and conditions</ButtonLink>
            </div>
          </article>

          <article className="flex flex-col rounded-[2rem] bg-water p-7 text-forest md:p-10">
            <h3 className="display text-[clamp(2rem,3.6vw,3rem)] leading-none">{others.name}</h3>
            <p className="mt-2 text-lg font-semibold text-leaf">{others.sub}</p>
            <ul className="mt-6 space-y-2.5">
              {others.points.map(([t, d]) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                  <span>
                    <strong className="font-semibold">{t}:</strong> <span className="text-stone">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <ButtonLink href={others.href}>See electricity and water tenders</ButtonLink>
              <ButtonLink href={`${others.href}#terms`} variant="outline">Terms and conditions</ButtonLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
