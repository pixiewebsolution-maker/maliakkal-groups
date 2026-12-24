import type { Metadata } from "next";
import Link from "next/link";
import { SimpleHero } from "@/components/SimpleHero";
import { AdvisorForm } from "@/components/RegistrationForms";
import { ADVISORY_FEE, ADVISORY_FEE_NOTE, ADVISORY_FEE_TEXT, REPLY_DAYS, advisorCategories } from "@/lib/portal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Advisory Board registration",
  description: `Register for the Trust Advisory Board of ${site.payee}: legal, finance, business, agriculture, export and import, and scientific research advisors.`,
  alternates: { canonical: "/registration-portal/advisory-board" },
};

/** The Trust Advisory Board terms, in short. */
const terms: [string, string][] = [
  ["Advisory role only", "Members advise and consult. Membership gives no executive, administrative, managerial, ownership or governing authority over the Trust."],
  ["No final decisions", "Members may join discussions and review proposals, business plans, projects and initiatives, and give their opinion and guidance. The final decision always rests with the Trust's management."],
  ["No financial authority", "Members have no control over the Trust's bank accounts, funds, assets, investments, payments or spending, unless the Trust authorises it separately in writing."],
  ["No approval or signing authority", "Members cannot approve, sign or commit the Trust to any contract, agreement, transaction, expense, appointment or other legal or financial obligation."],
  ["Suggestions and guidance", "Members may propose ideas, give strategic guidance, find opportunities and share information and resources. The Trust considers them at its discretion."],
  ["Reviews and discussions", "Members may be invited to review plans, projects, proposals and policies. Taking part is advisory and is never final approval."],
  ["Registration fee", `A non-refundable registration fee of ${ADVISORY_FEE_TEXT} is paid on enrolment. It does not guarantee any job, payment, financial benefit, ownership, position or decision-making authority.`],
  ["The fee is never refunded", "Not on resignation, withdrawal, termination, removal, suspension or any other end of membership, whatever the reason."],
  ["Leaving the board", "The Trust may end, suspend or remove a membership when it considers it necessary, and will tell the member. A member may resign at any time by telling the Trust, with no notice period."],
  ["After membership ends", "The former member must no longer present themselves as a member or representative of the Trust Advisory Board, and has no further rights from membership."],
  ["Following the rules", "Members follow the Trust's rules, policies, procedures, confidentiality requirements and lawful directions that apply to their advisory role."],
];

export default function AdvisoryBoardPage() {
  return (
    <>
      <SimpleHero
        title="Advisory Board registration"
        intro={
          <>
            Join the Trust Advisory Board and help guide our projects, from fair food prices to drinking water, with your
            experience. Looking to supply us instead?{" "}
            <Link href="/registration-portal" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
              Register for tenders
            </Link>
            .
          </>
        }
      />

      <section className="container-x grid gap-10 pb-20 md:pb-28 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)] lg:gap-14">
        <AdvisorForm />
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.5rem] bg-forest p-7 text-paper">
            <p className="text-paper/75">Registration fee</p>
            <p className="display mt-1 text-5xl text-lime">{ADVISORY_FEE}</p>
            <p className="mt-1">{ADVISORY_FEE_NOTE}</p>
            <p className="mt-1 text-sm text-paper/75">Non-refundable. Paid online or by bank transfer after we confirm your application.</p>
          </div>
          <div className="rounded-[1.5rem] border border-line bg-paper-2 p-7">
            <h2 className="font-semibold text-forest">Advisor categories</h2>
            <p className="mt-2 text-stone">{Object.values(advisorCategories).join(", ")}.</p>
            <h2 className="mt-5 font-semibold text-forest">What happens next</h2>
            <p className="mt-2 text-stone">We contact you within {REPLY_DAYS} days by phone, WhatsApp or email to talk about your role.</p>
          </div>
        </aside>
      </section>

      <section id="terms" className="scroll-mt-28 bg-paper-2">
        <div className="container-x py-20 md:py-24">
          <h2 className="display max-w-[18ch] text-[clamp(2.4rem,5vw,4rem)] text-forest">Trust Advisory Board terms and conditions</h2>
          <p className="mt-5 max-w-[62ch] text-stone">By registering, you confirm you have read, understood and agree to these terms.</p>
          <ol className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
            {terms.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="display w-8 shrink-0 text-2xl text-leaf">{i + 1}</span>
                <span>
                  <span className="block font-semibold text-forest">{t}</span>
                  <span className="mt-1 block text-stone">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
