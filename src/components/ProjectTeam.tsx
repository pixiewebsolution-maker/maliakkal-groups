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
        const num = lead ? "bg-forest text-lime" : dark ? "bg-lime text-forest" : "bg-forest text-lime";
        return (
          <li key={t.org} className={`flex flex-col rounded-[1.5rem] p-6 md:p-7 ${card}`}>
            {/* Sized so "Group 4S (Ex-Military Teams) worldwide" stays on one line on a computer. */}
            <h3 className="display text-[clamp(1.5rem,2.2vw,1.9rem)] leading-tight text-balance">{t.org}</h3>
            <ol className="mt-4 space-y-2">
              {/* The partner's role comes first, as a point like the duties below it, all numbered. */}
              <li className="flex gap-2.5">
                <span aria-hidden className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold ${num}`}>1</span>
                <span>
                  <strong className="font-semibold">Role:</strong> <span className={muted}>{t.role}</span>
                </span>
              </li>
              {t.duties.map((d, n) => (
                <li key={d} className="flex gap-2.5">
                  <span aria-hidden className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold ${num}`}>{n + 2}</span>
                  <span className={muted}>{d}</span>
                </li>
              ))}
            </ol>
          </li>
        );
      })}
    </ul>
  );
}
