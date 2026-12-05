import type { Profile, Referee } from "@/db/schema";

export type FormValues = Record<string, string | string[] | undefined>;

const str = (v: unknown) => (v === null || v === undefined ? undefined : String(v));
const yn = (v: boolean | null | undefined) => (v === true ? "yes" : v === false ? "no" : undefined);

/** Turns the stored registration into the flat values the form fields expect. */
export function profileToValues(p: Profile | null, refs: Referee[], fallback: { name: string; phone: string }): FormValues {
  const out: FormValues = {
    applicantType: str(p?.applicantType),
    applicantTypeOther: str(p?.applicantTypeOther),
    organisationName: str(p?.organisationName),
    teamName: str(p?.teamName),
    teamSize: str(p?.teamSize),
    registrationNumber: str(p?.registrationNumber),
    yearEstablished: str(p?.yearEstablished),
    fpoMemberCount: str(p?.fpoMemberCount),
    gstNumber: str(p?.gstNumber),
    panNumber: str(p?.panNumber),
    contactPerson: str(p?.contactPerson) ?? fallback.name,
    designation: str(p?.designation),
    phone: str(p?.phone) ?? fallback.phone,
    whatsapp: str(p?.whatsapp),
    alternatePhone: str(p?.alternatePhone),
    addressLine1: str(p?.addressLine1),
    addressLine2: str(p?.addressLine2),
    city: str(p?.city),
    district: str(p?.district),
    state: str(p?.state),
    panchayat: str(p?.panchayat),
    pincode: str(p?.pincode),
    dateOfBirth: str(p?.dateOfBirth),
    qualification: str(p?.qualification),
    qualificationDetails: str(p?.qualificationDetails),
    biodata: str(p?.biodata),
    experience: str(p?.experience),
    yearsExperience: str(p?.yearsExperience),
    tendersParticipated: str(p?.tendersParticipated),
    tendersWon: str(p?.tendersWon),
    experienceDetails: str(p?.experienceDetails),
    productCategories: p?.productCategories ?? [],
    productDetails: str(p?.productDetails),
    canFurnishEmdBg: yn(p?.canFurnishEmdBg),
    acceptsInlandLc: yn(p?.acceptsInlandLc),
    annualTurnover: str(p?.annualTurnover),
    bankAccountName: str(p?.bankAccountName),
    bankName: str(p?.bankName),
    bankIfsc: str(p?.bankIfsc),
    preferredContact: p?.preferredContact ?? [],
    declarationAccepted: p?.declarationAccepted ? "on" : undefined,
  };
  for (const r of refs) {
    const n = r.position;
    out[`ref${n}Name`] = r.name;
    out[`ref${n}Organisation`] = str(r.organisation);
    out[`ref${n}Designation`] = str(r.designation);
    out[`ref${n}Phone`] = r.phone;
    out[`ref${n}Email`] = str(r.email);
    out[`ref${n}Relationship`] = str(r.relationship);
  }
  return out;
}
