import { Check } from "lucide-react";
import { projectTeam } from "@/lib/site";

/** Who runs the projects: each partner, its role, and what it is responsible for. */
export function ProjectTeam({ dark = false }: { dark?: boolean }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {projectTeam.map((t, i) => {
        const lead = i === 0;
        const card = lead
          ? "bg-lime text-forest"
          : dark
            ? "bg-paper/8 text-paper ring-1 ring-paper/15"
            : "bg-paper text-forest ring-1 ring-line";
        const muted = lead ? "text-forest/80" : dark ? "text-paper/75" : "text-stone";
        const tick = lead ? "text-forest" : dark ? "text-lime" : "text-leaf";
        return (
          <li key={t.org} className={`flex flex-col rounded-[1.5rem] p-6 md:p-7 ${card}`}>
            <h3 className="display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight">{t.org}</h3>
            <ul className="mt-4 space-y-2">
              {/* The partner's role comes first, as a point like the duties below it. */}
              <li className="flex gap-2.5">
                <Check className={`mt-1 h-4 w-4 shrink-0 ${tick}`} aria-hidden />
                <span>
                  <strong className="font-semibold">Role:</strong> <span className={muted}>{t.role}</span>
                </span>
              </li>
              {t.duties.map((d) => (
                <li key={d} className="flex gap-2.5">
                  <Check className={`mt-1 h-4 w-4 shrink-0 ${tick}`} aria-hidden />
                  <span className={muted}>{d}</span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
