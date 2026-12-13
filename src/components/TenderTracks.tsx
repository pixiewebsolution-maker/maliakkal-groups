import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "./Button";
import { PackGallery } from "./PackGallery";
import { FEE_TEXT, tenderTracks, type TenderTrack } from "@/lib/portal";
import { foodRange } from "@/lib/site";

/** The packs each tender's raw materials go into, shown on the Food and Foods tender cards. */
const packsFor: Partial<Record<TenderTrack["key"], { packs: { name: string; image: string; alt: string }[]; cols: 2 | 3; label: string }>> = {
  fpo: { packs: foodRange.readyToEat.map(({ name, image, alt }) => ({ name, image, alt })), cols: 3, label: "The five Food (Ready to Eat & Drink) products" },
  foods: { packs: foodRange.readyToCook.map(({ name, image, alt }) => ({ name, image, alt })), cols: 2, label: "The four Foods (Ready to Cook) products" },
};

const looks: Record<TenderTrack["key"], { card: string; title: string; bracket: string; tick: string; text: string; num: string; dark: boolean }> = {
  fpo: { card: "bg-forest text-paper", title: "text-lime", bracket: "text-paper/80", tick: "text-lime", text: "text-paper/85", num: "bg-lime text-forest", dark: true },
  foods: { card: "bg-paper-2 text-forest ring-1 ring-line", title: "text-forest", bracket: "text-saffron-2", tick: "text-leaf", text: "text-stone", num: "bg-forest text-lime", dark: false },
  power: { card: "bg-saffron/10 text-forest ring-1 ring-saffron/25", title: "text-forest", bracket: "text-saffron-2", tick: "text-saffron-2", text: "text-stone", num: "bg-forest text-lime", dark: false },
  water: { card: "bg-water text-forest", title: "text-forest", bracket: "text-leaf", tick: "text-leaf", text: "text-stone", num: "bg-forest text-lime", dark: false },
  others: { card: "bg-lime/30 text-forest", title: "text-forest", bracket: "text-leaf", tick: "text-leaf", text: "text-stone", num: "bg-forest text-lime", dark: false },
};

/** A tender's name with its bracket, e.g. "(Ready to Cook)", set smaller so the main words lead. With `stacked`, the bracket gets its own line. */
export function TenderName({ name, bracketClass = "", stacked = false }: { name: string; bracketClass?: string; stacked?: boolean }) {
  const i = name.indexOf(" (");
  if (i < 0) return <>{name}</>;
  return (
    <>
      {name.slice(0, i)}{" "}
      <span className={`${stacked ? "mt-2 block text-[0.6em]" : "text-[0.55em] whitespace-nowrap"} ${bracketClass}`}>{name.slice(i + 1)}</span>
    </>
  );
}

/**
 * The five tenders: Food and Foods side by side, then Power, Water and Others as wide cards.
 * `beside` puts a project next to its tender inside the same card (the E-Generator by Power, the water project by Water).
 */
export function TenderTracks({ className = "", beside = {} }: { className?: string; beside?: Partial<Record<TenderTrack["key"], ReactNode>> }) {
  return (
    <section aria-labelledby="tender-tracks" className={className}>
      <div className="container-x py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="tender-tracks" className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Apply for tenders</h2>
          <div className="max-w-[46ch]">
            <p className="text-lg text-stone">
              FPO (Farmer Producer Organisations), farmers and suppliers can apply. Choose your tender below and apply online.
            </p>
            <p className="mt-3 inline-block rounded-2xl bg-saffron/10 px-4 py-2.5 text-forest ring-1 ring-saffron/30">
              <strong>Tender registration fee:</strong> {FEE_TEXT} for each tender application, paid online.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {Object.values(tenderTracks).map((t, i) => {
            const l = looks[t.key];
            const extra = beside[t.key];
            const wide = t.key === "others" || Boolean(extra);
            return (
              <article
                key={t.key}
                className={`rounded-[2rem] p-7 md:p-10 ${wide ? "lg:col-span-2" : ""} ${extra ? "grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10" : "flex flex-col"} ${l.card}`}
              >
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start gap-4">
                    <span aria-hidden className={`display grid h-12 w-12 shrink-0 place-items-center rounded-full text-2xl md:h-14 md:w-14 md:text-3xl ${l.num}`}>
                      {i + 1}
                    </span>
                    <h3 className={`display pt-1 text-[clamp(2rem,3.2vw,2.8rem)] leading-none ${l.title}`}>
                      <span className="sr-only">{i + 1}. </span>
                      <TenderName name={t.name} bracketClass={l.bracket} stacked />
                    </h3>
                  </div>
                  {t.points.length > 0 && (
                    <ul className="mt-6 space-y-3">
                      {t.points.map(([p, d]) => (
                        <li key={p} className="flex gap-2.5">
                          <Check className={`mt-1 h-4 w-4 shrink-0 ${l.tick}`} aria-hidden />
                          <span>
                            <strong className="font-semibold">{p}:</strong> <span className={l.text}>{d}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {packsFor[t.key] ? (
                    <div className="mt-8">
                      <p className={`mb-4 font-semibold ${l.dark ? "text-paper" : "text-forest"}`}>{packsFor[t.key]!.label}</p>
                      <PackGallery packs={packsFor[t.key]!.packs} cols={packsFor[t.key]!.cols} match sizes="(min-width: 1024px) 11rem, (min-width: 640px) 28vw, 45vw" />
                    </div>
                  ) : null}
                  <div className={`flex flex-wrap gap-3 ${extra ? "pt-8" : wide ? "mt-auto pt-6" : "mt-auto pt-8"}`}>
                    <ButtonLink href={t.href} variant={l.dark ? "light" : "primary"}>{t.cta}</ButtonLink>
                    <ButtonLink href={`${t.href}#terms`} variant={l.dark ? "outline-light" : "outline"}>Terms &amp; conditions and details</ButtonLink>
                  </div>
                </div>
                {extra}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
