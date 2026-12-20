import { Check, X } from "lucide-react";
import { stageFor, type StageKind } from "@/lib/portal";

/** "Current Stage": every step of a tender, registration or complaint, with the current one marked. */
export function StageTracker({ kind, status }: { kind: StageKind; status: string }) {
  const s = stageFor(kind, status);
  return (
    <div>
      <p className="text-lg text-forest">
        Current Stage: <strong className={s.bad ? "text-red-800" : "text-leaf"}>{s.steps[s.current]}</strong>
      </p>
      <ol className="mt-4 grid gap-3 sm:auto-cols-fr sm:grid-flow-col sm:gap-2">
        {s.steps.map((step, i) => {
          const now = i === s.current;
          const failed = now && s.bad;
          const past = !failed && (i < s.current || (now && s.done));
          const dot = failed
            ? "bg-red-700 text-white"
            : past
              ? "bg-leaf text-white"
              : now
                ? "bg-lime text-forest ring-4 ring-lime/40"
                : "bg-paper text-stone ring-1 ring-line";
          return (
            <li key={step} aria-current={now ? "step" : undefined} className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
              <span className="flex items-center gap-2 sm:w-full">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-semibold ${dot}`} aria-hidden>
                  {failed ? <X className="h-4 w-4" /> : past ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                {i < s.steps.length - 1 ? (
                  <span className={`hidden h-0.5 flex-1 rounded sm:block ${i < s.current ? "bg-leaf" : "bg-line"}`} aria-hidden />
                ) : null}
              </span>
              <span className={now ? "font-semibold text-forest" : "text-stone"}>
                {step}
                {past && !now ? <span className="sr-only"> (done)</span> : null}
              </span>
            </li>
          );
        })}
      </ol>
      {s.text ? <p className="mt-4 text-stone">{s.text}</p> : null}
    </div>
  );
}
