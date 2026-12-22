import { managementDivisions } from "@/lib/site";

/** The nine management divisions: a quick picture of how everything works, at the bottom of every page. */
export function ManagementDivisions() {
  const { title, intro, items, extra } = managementDivisions;
  return (
    <section aria-labelledby="management-divisions" className="border-t border-line bg-paper-2">
      <div className="container-x py-14 md:py-16">
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-12">
          <h2 id="management-divisions" className="display text-[clamp(2.2rem,4.5vw,3.6rem)] text-forest">{title}</h2>
          <p className="max-w-[60ch] text-lg text-stone">{intro}</p>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([name, text], i) => (
            <li key={name} className="flex gap-4 rounded-[1.5rem] bg-paper p-5 ring-1 ring-line">
              <span className="display grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-xl text-lime">{i + 1}</span>
              <span>
                <span className="block text-xl font-semibold text-forest">{name}</span>
                <span className="mt-0.5 block text-lg text-stone">{text}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center gap-4 rounded-[1.5rem] bg-paper p-5 ring-1 ring-line">
            <span className="display grid h-11 min-w-11 shrink-0 place-items-center rounded-full bg-forest px-3 text-xl text-lime">{extra.number}</span>
            <span className="block text-xl font-semibold text-forest">{extra.name}</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
