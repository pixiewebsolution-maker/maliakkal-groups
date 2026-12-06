import { Check } from "lucide-react";
import { ButtonLink } from "./Button";
import { tenderTracks, type TenderTrack } from "@/lib/portal";

const looks: Record<TenderTrack["key"], { card: string; title: string; sub: string; tick: string; text: string; dark: boolean }> = {
  fpo: { card: "bg-forest text-paper", title: "text-lime", sub: "text-paper", tick: "text-lime", text: "text-paper/80", dark: true },
  foods: { card: "bg-paper-2 text-forest ring-1 ring-line", title: "text-forest", sub: "text-saffron-2", tick: "text-leaf", text: "text-stone", dark: false },
  power: { card: "bg-saffron/10 text-forest ring-1 ring-saffron/25", title: "text-forest", sub: "text-saffron-2", tick: "text-saffron-2", text: "text-stone", dark: false },
  water: { card: "bg-water text-forest", title: "text-forest", sub: "text-leaf", tick: "text-leaf", text: "text-stone", dark: false },
  others: { card: "bg-lime/30 text-forest", title: "text-forest", sub: "text-leaf", tick: "text-leaf", text: "text-stone", dark: false },
};

/** The five kinds of tender: the two food tenders, then Power and Water, side by side, then the wide "Others" card. Each links to its own page and terms. */
export function TenderTracks({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="tender-tracks" className={className}>
      <div className="container-x py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="tender-tracks" className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Tenders</h2>
          <p className="max-w-[46ch] text-stone">Five kinds of tender. Each has its own terms and conditions.</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {Object.values(tenderTracks).map((t) => {
            const l = looks[t.key];
            const wide = t.key === "others";
            return (
              <article key={t.key} className={`flex flex-col rounded-[2rem] p-7 md:p-10 ${wide ? "lg:col-span-2" : ""} ${l.card}`}>
                <p className={`font-semibold ${l.sub}`}>{t.sub}</p>
                <h3 className={`display mt-2 text-[clamp(2rem,3.2vw,2.8rem)] leading-none ${l.title}`}>{t.name}</h3>
                <ul className={`mt-6 ${wide ? "grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4" : "space-y-3"}`}>
                  {t.points.map(([p, d]) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className={`mt-1 h-4 w-4 shrink-0 ${l.tick}`} aria-hidden />
                      <span>
                        <strong className="font-semibold">{p}:</strong> <span className={l.text}>{d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <ButtonLink href={t.href} variant={l.dark ? "light" : "primary"}>{t.cta}</ButtonLink>
                  <ButtonLink href={`${t.href}#terms`} variant={l.dark ? "outline-light" : "outline"}>Terms &amp; conditions</ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
