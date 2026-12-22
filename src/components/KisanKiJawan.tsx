import { ButtonLink } from "./Button";
import { waLink } from "@/lib/site";

/** The team behind Kissan Ki Jawan, from each country down to every panchayat. No head counts, by request. */
const roles: [string, string][] = [
  ["Country heads", "Lead Kissan Ki Jawan in each country."],
  ["State heads", "One head for each state."],
  ["District heads", "One head for each district."],
  ["Panchayat Jawans", "Jawans who work with the farmers in every panchayat."],
];

const about = "With retired military personnel and Farmer Producer Organisations (FPO) worldwide.";

const joinText = "Hello, I would like to join Kissan Ki Jawan.";

/**
 * Kissan Ki Jawan: our motive, shown with a small "Our Motive" heading above it.
 * `compact` is the band on the home page; the full version, with every role, is on the FPO page.
 */
export function KisanKiJawan({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section aria-labelledby="kisan-ki-jawan-band" className="border-t border-line bg-paper-2">
        <div className="container-x flex flex-col gap-6 py-10 md:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="kisan-ki-jawan-band" className="display text-[clamp(1.9rem,3.6vw,2.8rem)] leading-none text-forest">Our Motive</h2>
            <p className="display mt-2 text-[clamp(2.6rem,6vw,4.2rem)] leading-[0.9] text-saffron-2">
              Kissan Ki Jawan{" "}
              {/* The dot moves with the Hindi, so it never sits alone at the end of a line. */}
              {/* Its own line height, so the tall Hindi letters never run into the line above. */}
              <span className="inline-block leading-[1.3] whitespace-nowrap">
                <span className="text-[0.55em] text-forest">•</span>{" "}
                <span lang="hi" className="font-sans font-bold text-leaf">किसान की जवान</span>
              </span>
            </p>
            <p className="mt-3 max-w-[60ch] text-lg text-forest">
              {about}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/fpos#kisan-ki-jawan">See the roles</ButtonLink>
            <ButtonLink href={waLink(joinText)} variant="outline">Join on WhatsApp</ButtonLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="kisan-ki-jawan" className="scroll-mt-28 bg-forest-2 text-paper">
      <div className="container-x py-20 md:py-24">
        <h2 data-reveal className="display text-[clamp(2.2rem,4.5vw,3.4rem)] leading-none text-lime">Our Motive</h2>
        <p data-reveal className="display mt-2 text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] text-saffron">Kissan Ki Jawan</p>
        <p data-reveal className="mt-5 max-w-[60ch] text-lg text-paper/85">
          {about} We are building the team now.
        </p>
        <dl data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {roles.map(([role, d]) => (
            <div key={role} className="flex flex-col-reverse justify-end gap-2 rounded-[1.5rem] bg-paper/8 p-6 ring-1 ring-paper/15">
              <dd className="text-paper/85">{d}</dd>
              <dt className="display text-3xl text-lime">{role}</dt>
            </div>
          ))}
        </dl>
        <div data-reveal className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={waLink(joinText)} variant="light">Join on WhatsApp</ButtonLink>
        </div>
      </div>
    </section>
  );
}
