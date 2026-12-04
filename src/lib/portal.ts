/**
 * Labels and rules for the tender portal, shared by server and client code.
 */

export const MAX_UPLOAD_MB = 10;
/** We promise to reply within this many days of a registration being submitted. */
export const REPLY_DAYS = 5;

/** Fee for each tender application, paid online through Razorpay. Amounts in paise. */
export const APPLICATION_FEE = (() => {
  const base = 2024_00;
  const gstRate = 18;
  const gst = Math.round((base * gstRate) / 100);
  return { base, gstRate, gst, total: base + gst };
})();

/** ₹2,388.32 from paise. */
export const formatPaise = (paise: number) =>
  `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

export const applicantTypes = {
  fpo: "Farmer Producer Organisation (FPO)",
  company: "Private or public limited company",
  llp: "Limited liability partnership (LLP)",
  partnership: "Partnership firm",
  proprietorship: "Sole proprietorship",
  cooperative: "Co-operative society",
  ngo: "NGO, trust or society",
  individual: "Individual",
  other: "Other",
} as const;
export type ApplicantType = keyof typeof applicantTypes;

export const productCategories = {
  edible: "Edible products (food and farm produce)",
  fuel_energy: "Fuel and energy",
} as const;
export type ProductCategory = keyof typeof productCategories;

export const contactChannels = {
  phone: "Telephone",
  whatsapp: "WhatsApp",
  email: "Email",
  post: "Post",
} as const;
export type ContactChannel = keyof typeof contactChannels;

/** "telephone or WhatsApp", in the order the applicant chose. Falls back to all four. */
export function contactWays(channels: readonly string[]) {
  const words: Record<string, string> = { phone: "telephone", whatsapp: "WhatsApp", email: "email", post: "post" };
  const list = channels.map((c) => words[c]).filter(Boolean);
  return new Intl.ListFormat("en-GB", { type: "disjunction" }).format(list.length ? list : Object.values(words));
}

export const qualifications = [
  "Below 10th",
  "10th (SSLC)",
  "12th (Plus Two)",
  "ITI or diploma",
  "Graduate",
  "Postgraduate",
  "Professional (CA, CS, engineering, law, medicine)",
  "Doctorate",
] as const;

type Tone = "neutral" | "info" | "warn" | "good" | "bad";

export const registrationStatuses: Record<string, { label: string; tone: Tone; text: string }> = {
  draft: { label: "Not submitted", tone: "neutral", text: "Finish your registration and submit it for review." },
  submitted: { label: "Submitted", tone: "info", text: `We have your registration and will contact you within ${REPLY_DAYS} days.` },
  under_review: { label: "Under review", tone: "info", text: "Our team is checking your details and documents." },
  needs_changes: { label: "Changes needed", tone: "warn", text: "Please update your registration as asked below, then submit it again." },
  approved: { label: "Approved", tone: "good", text: "You are a registered vendor and can apply for open tenders." },
  rejected: { label: "Not approved", tone: "bad", text: "Your registration was not approved. See the note below." },
};

export const tenderStatuses: Record<string, { label: string; tone: Tone }> = {
  draft: { label: "Draft", tone: "neutral" },
  open: { label: "Open", tone: "good" },
  closed: { label: "Closed", tone: "neutral" },
  awarded: { label: "Awarded", tone: "info" },
  cancelled: { label: "Cancelled", tone: "bad" },
};

export const applicationStatuses: Record<string, { label: string; tone: Tone }> = {
  payment_pending: { label: "Awaiting payment", tone: "warn" },
  submitted: { label: "Submitted", tone: "info" },
  under_review: { label: "Under review", tone: "info" },
  shortlisted: { label: "Shortlisted", tone: "good" },
  rejected: { label: "Not selected", tone: "bad" },
  awarded: { label: "Awarded", tone: "good" },
  withdrawn: { label: "Withdrawn", tone: "neutral" },
};

export const securityModes = {
  emd: "Earnest money deposit (EMD)",
  bg: "Bank guarantee (BG)",
} as const;

export const documentKinds = {
  profile_photo: "Profile photo",
  biodata: "Biodata or CV",
  qualification: "Qualification certificate",
  fpo_certificate: "FPO registration certificate",
  registration_certificate: "Registration or incorporation certificate",
  gst_certificate: "GST registration certificate",
  pan_card: "PAN card",
  company_profile: "Company or team profile",
  experience_certificate: "Experience or work-order certificate",
  bank_details: "Cancelled cheque or bank details",
  emd_proof: "EMD payment proof",
  bg_document: "Bank guarantee",
  lc_document: "Letter of credit document",
  tender_document: "Tender document",
  other: "Other document",
  bpl_proof: "Proof of BPL status",
  id_proof: "ID proof",
} as const;
export type DocumentKind = keyof typeof documentKinds;

/** Kinds an applicant can upload to their registration. */
export const profileDocumentKinds: DocumentKind[] = [
  "profile_photo",
  "biodata",
  "qualification",
  "fpo_certificate",
  "registration_certificate",
  "gst_certificate",
  "pan_card",
  "company_profile",
  "experience_certificate",
  "bank_details",
  "other",
];

/** Documents needed before a registration can be submitted. */
export function requiredDocuments(p: { applicantType?: string | null; gstNumber?: string | null }): DocumentKind[] {
  const kinds: DocumentKind[] = ["profile_photo", "biodata"];
  if (p.applicantType === "fpo") kinds.push("fpo_certificate");
  if (["company", "llp", "cooperative"].includes(p.applicantType ?? "")) kinds.push("registration_certificate");
  if (p.gstNumber) kinds.push("gst_certificate");
  return kinds;
}

/* -------------------------------------------- Advisory Board and BPL families */

/** Non-refundable Advisory Board registration fee, paid after we confirm the application. */
export const ADVISORY_FEE = "₹2,024";

export const advisorCategories = {
  legal: "Legal",
  finance: "Finance",
  business: "Business",
  agriculture: "Agriculture",
  export_import: "Export / Import",
  scientific_research: "Scientific Research",
  other: "Other",
} as const;
export type AdvisorCategory = keyof typeof advisorCategories;

export const bplProofs = {
  ration_card_aay: "Ration card: yellow (AAY, Antyodaya)",
  ration_card_phh: "Ration card: pink (priority household, BPL)",
  bpl_certificate: "BPL certificate from the panchayat or village office",
  income_certificate: "Income certificate",
  other: "Other proof",
} as const;
export type BplProof = keyof typeof bplProofs;

/** Status of an Advisory Board or BPL family registration. */
export const requestStatuses: Record<string, { label: string; tone: Tone }> = {
  submitted: { label: "New", tone: "info" },
  under_review: { label: "Under review", tone: "info" },
  approved: { label: "Approved", tone: "good" },
  rejected: { label: "Not approved", tone: "bad" },
};

export const toneClass: Record<Tone, string> = {
  neutral: "bg-paper text-stone ring-line",
  info: "bg-water text-forest ring-forest/15",
  warn: "bg-saffron/15 text-saffron-2 ring-saffron/30",
  good: "bg-lime/40 text-forest ring-leaf/30",
  bad: "bg-red-50 text-red-800 ring-red-200",
};

export const formatDate = (d: Date | string | null | undefined) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }) : "";

export const formatDateTime = (d: Date | string | null | undefined) =>
  d
    ? new Date(d).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      })
    : "";

export const formatRupees = (v: string | number | null | undefined) =>
  v === null || v === undefined || v === "" ? "" : `₹${Number(v).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export const formatBytes = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);
