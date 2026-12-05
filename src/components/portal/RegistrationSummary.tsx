import type { Profile, Referee } from "@/db/schema";
import { applicantTypes, contactChannels, formatDate, productCategories, type ApplicantType } from "@/lib/portal";

type Row = [string, string | number | null | undefined];

function Group({ title, rows }: { title: string; rows: Row[] }) {
  const shown = rows.filter(([, v]) => v !== null && v !== undefined && v !== "");
  if (!shown.length) return null;
  return (
    <section className="rounded-[1.5rem] border border-line bg-paper-2 p-6 md:p-8">
      <h2 className="display text-2xl text-forest">{title}</h2>
      <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {shown.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm text-stone">{k}</dt>
            <dd className="font-medium whitespace-pre-line break-words text-forest">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const yn = (v: boolean | null) => (v === null ? null : v ? "Yes" : "No");

/** Read-only view of a registration, for the vendor after submitting and for admins. */
export function RegistrationSummary({ profile: p, referees }: { profile: Profile; referees: Referee[] }) {
  const address = [p.addressLine1, p.addressLine2, p.city, p.pincode].filter(Boolean).join(", ");
  return (
    <div className="space-y-5">
      <Group
        title="Organisation and team"
        rows={[
          ["Registration number", p.registrationNo],
          ["Type", p.applicantType ? (p.applicantType === "other" ? p.applicantTypeOther : applicantTypes[p.applicantType as ApplicantType]) : null],
          ["Organisation", p.organisationName],
          ["Team name", p.teamName],
          ["Team size", p.teamSize],
          ["Registration or CIN number", p.registrationNumber],
          ["Farmer members", p.fpoMemberCount],
          ["Year established", p.yearEstablished],
          ["GSTIN", p.gstNumber],
          ["PAN", p.panNumber],
        ]}
      />
      <Group
        title="Contact"
        rows={[
          ["Contact person", [p.contactPerson, p.designation].filter(Boolean).join(", ")],
          ["Phone", p.phone],
          ["WhatsApp", p.whatsapp],
          ["Alternate phone", p.alternatePhone],
          ["Address", address],
          ["State", p.state],
          ["District", p.district],
          ["Panchayat", p.panchayat],
          ["Contact by", p.preferredContact.map((c) => contactChannels[c]).join(", ")],
        ]}
      />
      <Group
        title="Qualification and biodata"
        rows={[
          ["Highest qualification", p.qualification],
          ["Details", p.qualificationDetails],
          ["Date of birth", p.dateOfBirth ? formatDate(p.dateOfBirth) : null],
          ["Biodata", p.biodata],
        ]}
      />
      <Group
        title="Experience and supply"
        rows={[
          ["Tender experience", p.experience === "experienced" ? "Experienced" : p.experience === "fresher" ? "Fresher" : null],
          ["Years in business", p.yearsExperience],
          ["Tenders applied for", p.tendersParticipated],
          ["Tenders won", p.tendersWon],
          ["Experience", p.experienceDetails],
          ["Annual turnover", p.annualTurnover],
          ["Products", p.productCategories.map((c) => productCategories[c]).join(", ")],
          ["Product details", p.productDetails],
          ["Can furnish EMD or BG", yn(p.canFurnishEmdBg)],
          ["Accepts PO with 100% inland LC", yn(p.acceptsInlandLc)],
        ]}
      />
      <Group
        title="Bank account"
        rows={[
          ["Account holder", p.bankAccountName],
          ["Bank and branch", p.bankName],
          ["IFSC", p.bankIfsc],
        ]}
      />
      {referees.map((r) => (
        <Group
          key={r.id}
          title={`Referee ${r.position}`}
          rows={[
            ["Name", r.name],
            ["Phone", r.phone],
            ["Email", r.email],
            ["Organisation", [r.organisation, r.designation].filter(Boolean).join(", ")],
            ["How they know the applicant", r.relationship],
          ]}
        />
      ))}
    </div>
  );
}
