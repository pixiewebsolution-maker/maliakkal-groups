import { ButtonLink } from "./Button";
import { waLink } from "@/lib/site";

/** The team behind Kisan (FPO) Ki Jawan, from the country down to every panchayat. */
const roles: [string, string, string][] = [
  ["1", "Country head", "Leads Kisan (FPO) Ki Jawan across India."],
  ["Every state", "State heads", "One head for each state."],
  ["800", "District heads", "One head for each district."],
  ["2 lakh", "Panchayat Jawans", "Around 2 lakh Jawans, one for each of 2 lakh panchayats."],
];

const joinText = "Hello, I would like to join Kisan (FPO) Ki Jawan.";

/**
 * Kisan (FPO) Ki Jawan: one of the site's main captions.
 * `compact` is the band on the home page; the full version, with every role, is on the FPO page.
 */
export function KisanKiJawan({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section aria-labelledby="kisan-ki-jawan-band" className="border-t border-line bg-paper-2">
        <div className="container-x flex flex-col gap-6 py-10 md:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="kisan-ki-jawan-band" className="display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.9] text-saffron-2">
              Kisan (FPO) Ki Jawan
            </h2>
            <p className="mt-3 max-w-[60ch] text-lg text-forest">
              Standing with every farmer and FPO. We need around 2 lakh Jawans for 2 lakh panchayats, with 800 district
              heads, state heads and a country head.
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
        <h2 data-reveal className="display text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] text-saffron">Kisan (FPO) Ki Jawan</h2>
        <p data-reveal className="mt-5 max-w-[60ch] text-lg text-paper/85">
          Standing with every farmer and Farmer Producer Organisation, in every panchayat in India. We are building the
          team now.
        </p>
        <dl data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {roles.map(([n, role, d]) => (
            <div key={role} className="flex flex-col-reverse justify-end gap-2 rounded-[1.5rem] bg-paper/8 p-6 ring-1 ring-paper/15">
              <dd className="text-paper/85">{d}</dd>
              <dt>
                <span className="display block text-5xl text-lime">{n}</span>
                <span className="mt-1 block text-lg font-semibold">{role}</span>
              </dt>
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
