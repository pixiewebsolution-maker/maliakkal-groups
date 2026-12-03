import { Plus } from "lucide-react";

export function Faq({ items, tone = "light" }: { items: { q: string; a: string }[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div data-reveal-stagger className={`divide-y ${dark ? "divide-paper/15 border-y border-paper/15" : "divide-line border-y border-line"}`}>
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left">
            <span className={`text-lg font-semibold ${dark ? "text-paper" : "text-forest"}`}>{item.q}</span>
            <span
              className={`faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-300 ${
                dark ? "bg-paper/10 text-lime" : "bg-forest text-paper"
              }`}
            >
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className={`max-w-[62ch] pb-6 pr-12 ${dark ? "text-paper/75" : "text-stone"}`}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
