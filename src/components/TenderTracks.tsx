import type { ReactNode } from "react";
import Link from "next/link";
import { ButtonLink } from "./Button";
import { greenFpo } from "./Fpo";
import { PackGallery } from "./PackGallery";
import { FEE_TEXT, tenderTracks, type TenderTrack } from "@/lib/portal";
import { foodRange } from "@/lib/site";

/** The packs each tender's raw materials go into, shown on the Food and Foods tender cards. */
const packsFor: Partial<Record<TenderTrack["key"], { packs: { name: string; image: string; alt: string }[]; cols: 2 | 3; label: string }>> = {
  fpo: { packs: foodRange.readyToEat.map(({ name, image, alt }) => ({ name, image, alt })), cols: 3, label: "The Food (Ready to Eat & Drink) products" },
  foods: { packs: foodRange.readyToCook.map(({ name, image, alt }) => ({ name, image, alt })), cols: 2, label: "The Foods (Ready to Cook) products" },
};

const looks: Record<TenderTrack["key"], { card: string; title: string; bracket: string; tick: string; text: string; num: string; dark: boolean }> = {
  fpo: { card: "bg-forest text-paper", title: "text-lime", bracket: "text-lime", tick: "text-lime", text: "text-paper/85", num: "bg-lime text-forest", dark: true },
  foods: { card: "bg-paper-2 text-forest ring-1 ring-line", title: "text-forest", bracket: "text-leaf", tick: "text-leaf", text: "text-stone", num: "bg-forest text-lime", dark: false },
  power: { card: "bg-saffron/10 text-forest ring-1 ring-saffron/25", title: "text-forest", bracket: "text-saffron-2", tick: "text-saffron-2", text: "text-stone", num: "bg-forest text-lime", dark: false },
  water: { card: "bg-water text-forest", title: "text-forest", bracket: "text-leaf", tick: "text-leaf", text: "text-stone", num: "bg-forest text-lime", dark: false },
  others: { card: "bg-lime/30 text-forest", title: "text-forest", bracket: "text-leaf", tick: "text-leaf", text: "text-stone", num: "bg-forest text-lime", dark: false },
};

/** An extra line on the small cards for the other tenders. */
const restNote: Partial<Record<TenderTrack["key"], { text: string; className: string }>> = {
  power: { text: "Only Farmer Producer Organisations (FPO)", className: "text-[0.7em] text-leaf" },
  water: { text: "Only Farmer Producer Organisations (FPO)", className: "text-[0.7em] text-leaf" },
  others: { text: "(Except Power & Water and Food & Foods)", className: "text-[0.7em] text-leaf" },
};

/** A tender's name with its bracket, e.g. "(Only FPO)", set smaller so the main words lead. With `stacked`, a long bracket gets its own line; an FPO bracket always stays beside the name. */
export function TenderName({ name, bracketClass = "", stacked = false }: { name: string; bracketClass?: string; stacked?: boolean }) {
  const i = name.indexOf(" (");
  if (i < 0) return <>{name}</>;
  return (
    <>
      {name.slice(0, i)}{" "}
      <span className={`${name.includes("FPO)") ? "text-[0.7em] whitespace-nowrap" : stacked && name.length - i > 8 ? "mt-2 block text-[0.6em]" : "text-[0.55em] whitespace-nowrap"} ${bracketClass}`}>{name.slice(i + 1)}</span>
    </>
  );
}

/** The line under a tender's name, such as "Ready to Eat & Drink. Drinks: tea and black coffee." */
export const tenderSub = (t: TenderTrack) => ("sub" in t ? t.sub : null);

/** A second short line under the name, such as "Long Shelf Life". */
export const tenderLife = (t: TenderTrack) => ("life" in t ? t.life : null);

/** Says plainly that a tender is the only way in. Shown under "Apply for tenders". */
export const ONLY_WAY = "Applying for a tender is the only way to take part. There is no other way to supply us or join our projects as a supplier.";

/**
 * The tenders as cards: Food and Foods side by side, then any others as wide cards.
 * `only` limits which tenders get a card; the rest are listed as links to their own pages.
 * `beside` puts a project next to its tender inside the same card.
 */
export function TenderTracks({ className = "", beside = {}, only }: { className?: string; beside?: Partial<Record<TenderTrack["key"], ReactNode>>; only?: TenderTrack["key"][] }) {
  const all = Object.values(tenderTracks);
  const shown = only ? all.filter((t) => only.includes(t.key)) : all;
  /** Food and Foods only: both are just for FPO (Farmer Producer Organisations). */
  const fpoOnly = shown.every((t) => t.key === "fpo" || t.key === "foods");
  const rest = only ? all.filter((t) => !only.includes(t.key)) : [];
  return (
    <section aria-labelledby="tender-tracks" className={className}>
      <div className="container-x py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="tender-tracks" className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">
              Apply for Tenders{fpoOnly ? " (Food & Foods)" : null}
              {fpoOnly ? <span className="mt-2 block text-[0.55em] leading-none text-leaf">Only Farmer Producer Organisations (FPO)</span> : null}
            </h2>
            <p className="mt-2 max-w-[44ch] text-lg font-semibold text-forest">{ONLY_WAY}</p>
          </div>
          <div className="max-w-[46ch]">
            <p className="text-lg text-stone">
              {greenFpo(
                fpoOnly
                  ? "Only Farmer Producer Organisations (FPO) can apply for the Food and Foods tenders. Choose yours below and apply online."
                  : "Only Farmer Producer Organisations (FPO) can apply for the Food, Foods, Power and Water tenders, and suppliers for the others. Choose your tender below and apply online.",
              )}
            </p>
            <p className="mt-3 inline-block rounded-2xl bg-saffron/10 px-4 py-2.5 text-forest ring-1 ring-saffron/30">
              <strong>Tender registration fee:</strong> {FEE_TEXT} for each tender application, paid online.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {shown.map((t) => {
            const i = all.indexOf(t);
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
                  {tenderSub(t) ? <p className={`mt-4 text-[1.3rem] leading-snug font-bold md:text-2xl ${l.dark ? "text-paper" : "text-forest"}`}>{tenderSub(t)}</p> : null}
                  {tenderLife(t) ? <p className={`mt-1 font-semibold ${l.tick}`}>{tenderLife(t)}</p> : null}
                  {t.points.length > 0 && (
                    <ol className="mt-6 space-y-3">
                      {t.points.map(([p, d], n) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold ${l.num}`}>{n + 1}</span>
                          <span>
                            <strong className="font-semibold">{d ? `${p}:` : p}</strong>{" "}
                            {d ? <span className={l.text}>{greenFpo(d, l.dark ? "text-lime" : "text-leaf")}</span> : null}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {packsFor[t.key] ? (
                    <div className="mt-8">
                      <p className={`mb-4 font-semibold ${l.dark ? "text-paper" : "text-forest"}`}>{packsFor[t.key]!.label}</p>
                      <PackGallery packs={packsFor[t.key]!.packs} cols={packsFor[t.key]!.cols} match sizes="(min-width: 1024px) 11rem, (min-width: 640px) 28vw, 45vw" />
                    </div>
                  ) : null}
                  <div className={`flex flex-wrap gap-3 ${extra ? "pt-8" : wide ? "mt-auto pt-6" : "mt-auto pt-8"}`}>
                    {/* Both buttons look the same and open the same page: the tender, with its terms further down. */}
                    <ButtonLink href={t.href} variant={l.dark ? "light" : "primary"} plain>
                      Click here to {t.cta.charAt(0).toLowerCase() + t.cta.slice(1)}
                    </ButtonLink>
                    <ButtonLink href={`${t.href}#terms`} variant={l.dark ? "light" : "primary"}>Terms &amp; conditions and details</ButtonLink>
                  </div>
                </div>
                {extra}
              </article>
            );
          })}
        </div>
        {rest.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xl font-semibold text-forest">Other tenders, each on its own page</h3>
            {/* One row each, so the note sits on the right of the tender's name. */}
            <ul className="mt-4 grid gap-4">
              {rest.map((t) => (
                <li key={t.key}>
                  <Link href={t.href} className={`lift group grid items-center gap-x-8 gap-y-4 rounded-[1.5rem] p-6 md:grid-cols-[auto_1fr_auto] ${looks[t.key].card}`}>
                    <span className="display text-[clamp(1.6rem,2.4vw,2rem)] leading-none">
                      <TenderName name={t.name} bracketClass={looks[t.key].bracket} stacked />
                    </span>
                    {restNote[t.key] ? <span className={`display text-[clamp(1.6rem,2.4vw,2rem)] leading-none`}><span className={`lg:whitespace-nowrap ${restNote[t.key]!.className}`}>{restNote[t.key]!.text}</span></span> : <span className="hidden md:block" />}
                    {/* Looks the same on every card, and stays dark green when pointed at. */}
                    <span className="inline-flex w-fit shrink-0 flex-wrap items-center gap-x-1.5 rounded-full bg-forest px-6 py-3 text-[0.98rem] font-semibold text-paper">
                      <span className="whitespace-nowrap">Click here -</span>
                      <span>{t.cta}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
