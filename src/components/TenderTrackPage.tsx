import Link from "next/link";
import { Check } from "lucide-react";
import { Suspense, type ReactNode } from "react";
import { VendorButtons } from "./VendorButtons";
import { OpenTenders } from "./TenderList";
import { ONLY_WAY, TenderName, tenderLife, tenderSub } from "./TenderTracks";
import { tenderTracks, type TenderTrack } from "@/lib/portal";

/** A page for one kind of tender: what it's for, its open tenders, and its terms and conditions. `project` is shown beside the points, such as the E-Generator on the Power page. */
export function TenderTrackPage({ track, project }: { track: TenderTrack; project?: ReactNode }) {
  const others = Object.values(tenderTracks).filter((t) => t.key !== track.key);
  const dark = track.key === "fpo";
  return (
    <>
      <section className="container-x pt-10 pb-12 md:pt-16">
        <Link href="/tenders" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
          All tenders
        </Link>
        <h1 className="rise display mt-6 max-w-[20ch] text-[clamp(2.6rem,6vw,4.8rem)] text-balance text-forest">
          <TenderName name={track.name} bracketClass="text-leaf" />
        </h1>
        {tenderSub(track) ? <p className="rise-1 mt-3 text-xl font-semibold text-leaf">{tenderSub(track)}</p> : null}
        {tenderLife(track) ? <p className="rise-1 mt-1 text-lg font-semibold text-forest">{tenderLife(track)}</p> : null}
        <p className="rise-1 mt-5 max-w-[60ch] text-lg font-semibold text-forest">{ONLY_WAY}</p>
        <p className="rise-1 mt-3 max-w-[60ch] text-lg text-stone">{track.intro}</p>
        <div className="rise-2 mt-7 flex flex-wrap gap-3">
          <VendorButtons page="tenders" />
        </div>
      </section>

      {project ? <section className="container-x pb-16">{project}</section> : null}

      {track.points.length > 0 && (
        <section className="container-x pb-16">
          <dl className={`grid gap-4 rounded-[2rem] p-6 sm:grid-cols-2 md:p-8 xl:grid-cols-4 ${dark ? "bg-forest text-paper" : "bg-water text-forest"}`}>
            {track.points.map(([t, d]) => (
              <div key={t} className="flex flex-col-reverse justify-end gap-1">
                {d ? <dd className={dark ? "text-paper/80" : "text-stone"}>{d}</dd> : null}
                <dt className={`display text-2xl ${dark ? "text-lime" : "text-forest"}`}>{t}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="container-x pb-20">
        <h2 className="display text-4xl text-forest">Open now</h2>
        <Suspense fallback={<p className="mt-4 text-stone">Loading tenders…</p>}>
          <OpenTenders categories={track.categories} />
        </Suspense>
      </section>

      {"benefits" in track ? (
        <section id="benefits" className="scroll-mt-28 container-x pb-20">
          <div className="rounded-[2rem] bg-water p-7 md:p-10">
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-forest">Benefits &amp; conditions</h2>
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {track.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-forest">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section id="terms" className="scroll-mt-28 bg-paper-2">
        <div className="container-x grid gap-10 py-20 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(2.4rem,5vw,4rem)] text-forest">Terms &amp; conditions</h2>
            <p className="mt-4 max-w-[40ch] text-stone">
              These apply to all {track.short}. You agree to them when you apply. Last updated December 2026.
            </p>
            <p className="mt-6 max-w-[40ch] text-stone">Applying for another kind?</p>
            <ul className="mt-2 space-y-1">
              {others.map((o) => (
                <li key={o.key}>
                  <Link href={`${o.href}#terms`} className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                    Terms for {o.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ol className="space-y-5">
            {track.terms.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-x-3">
                <span className="display text-2xl leading-7 text-leaf">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-forest">{t}</h3>
                  <p className="mt-1 text-stone">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
