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
  fuel_energy: "Electricity and energy",
  water: "Water",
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

/* ------------------------------------------------------------ tender types */

const FEE_TEXT = "₹2,024 + 18% GST (₹2,388.32)";

/**
 * The two kinds of tender, each with its own page and its own terms and conditions.
 * A tender's category decides which terms apply when someone applies.
 */
export const tenderTracks = {
  fpo: {
    key: "fpo",
    name: "Tender for FPOs",
    short: "FPO tenders",
    sub: "Food items from Farmer Producer Organisations",
    href: "/tenders/fpo",
    categories: ["edible"] as ProductCategory[],
    intro:
      "For Farmer Producer Organisations (FPOs) and farmers' groups who grow or make food. We pay a fair price, and payment is secured by a Letter of Credit.",
    points: [
      ["Fair price", "Production cost + 50% profit margin"],
      ["Food items only", "Grains, pulses, vegetables, fruits, spices, herbs and other food"],
      ["Safe payment", "Paid through a Letter of Credit (LC) from our bank"],
      ["New FPOs welcome", "GST is optional"],
      ["Free help", "Organic pesticides, technology, machinery and fertilisers, free when you produce under our supervision"],
    ] as [string, string][],
    /** Shown on the FPO page and in the FPO tender application form. */
    benefits: [
      "If you produce under our supervision and control, we give you the organic pesticides, technology, machinery and fertilisers you need, free of charge, on approved requests.",
      "We buy your products at the agreed production cost plus a 50% profit margin.",
      "Anyone who wants to take part in the projects can buy shares worth from 1.24 paise to ₹1.24 lakh, once the share structure is confirmed.",
      "If you don't have a project yet, we will offer you a suitable one.",
      "Food and Foods are the projects running now.",
      "Every manufacturing unit is watched by CCTV cameras.",
      "Taking or using water from streams or other water sources without permission is not allowed.",
    ],
    terms: [
      ["Who can apply", "Registered Farmer Producer Organisations (FPOs) and farmers' groups, including new FPOs. GST registration is optional."],
      ["What you can supply", "Only food items, such as grains, pulses, vegetables, fruits, spices and herbs. Other goods are not bought through FPO tenders."],
      ["Price", "We pay your production cost plus a 50% profit margin. Give your production cost with your offer. Our team may ask how it was worked out."],
      ["Quality", "Produce must match the quality, quantity and packing in the tender. We prefer natural and organic produce, free from harmful chemicals. Each lot may be tested before we accept it, and a lot that fails can be returned."],
      ["Payment", "Payment is made against our purchase order through a 100% inland Letter of Credit (LC) from our bank."],
      ["Application fee", `Registering as a vendor is free. Each tender application costs ${FEE_TEXT}, paid online. The fee is not refunded.`],
      ["EMD or bank guarantee", "If a tender asks for an EMD or a bank guarantee, give it as stated in that tender."],
      ["Delivery", "Deliver to the place and within the time stated in the tender and the purchase order."],
      ["Supervision and CCTV", "Production is carried out under our approved supervision and quality control. Every manufacturing unit is watched by CCTV cameras."],
      ["Water sources", "Taking or using water from streams or other water sources without permission is not allowed."],
      ["True information", "Every detail and document you give must be true. A false detail can lead to your application or order being cancelled."],
      ["Our decision", `We reply to every application within ${REPLY_DAYS} days. Maliakkal Groups may accept or reject any application.`],
      ["Each tender's own terms", "Each tender notice and purchase order can add its own terms. Where they differ from these, the tender notice and purchase order apply."],
    ] as [string, string][],
  },
  others: {
    key: "others",
    name: "Tender for Others",
    short: "electricity and water tenders",
    sub: "Electricity and Water",
    href: "/tenders/electricity-and-water",
    categories: ["fuel_energy", "water"] as ProductCategory[],
    intro:
      "For companies, firms, contractors and makers who supply or install electricity and water projects, such as solar and wind power, battery generators and machines that make drinking water from air.",
    points: [
      ["Electricity", "Solar, wind, battery generators and energy storage"],
      ["Water", "Drinking water machines, purification and bottling"],
      ["Safe payment", "Purchase order with a 100% inland Letter of Credit (LC)"],
      ["Clear terms", "EMD or bank guarantee and time to finish in every tender"],
    ] as [string, string][],
    terms: [
      ["Who can apply", "Companies, firms, contractors, makers and individuals registered as vendors, who supply or install electricity or water products and projects."],
      ["GST and PAN", "You need a valid GST registration and PAN to apply."],
      ["What the work covers", "Each tender says what is needed: supply, installation, testing, training, maintenance, or all of these."],
      ["Price", "Quote a firm price that includes taxes, transport and installation, unless the tender says otherwise. Your price must stay valid for the time stated in the tender."],
      ["Standards and safety", "Equipment must meet the Indian standards and safety rules that apply to it. Drinking water must meet the Indian standard for drinking water (IS 10500)."],
      ["Warranty and service", "State the warranty and after-sales service you give with your offer."],
      ["EMD or bank guarantee", "Give the EMD or bank guarantee stated in the tender. It is returned to applicants who are not selected."],
      ["Payment", "Payment is made against our purchase order through a 100% inland Letter of Credit (LC) from our bank."],
      ["Application fee", `Registering as a vendor is free. Each tender application costs ${FEE_TEXT}, paid online. The fee is not refunded.`],
      ["Time to finish", "Finish the work within the time stated in the tender and the purchase order. A delay can lead to the order being cancelled."],
      ["True information", "Every detail and document you give must be true. A false detail can lead to your application or order being cancelled."],
      ["Our decision", `We reply to every application within ${REPLY_DAYS} days. Maliakkal Groups may accept or reject any application.`],
      ["Each tender's own terms", "Each tender notice and purchase order can add its own terms. Where they differ from these, the tender notice and purchase order apply."],
    ] as [string, string][],
  },
} as const;

export type TenderTrack = (typeof tenderTracks)[keyof typeof tenderTracks];

/** Which terms apply to a tender in this category. */
export const trackFor = (category: ProductCategory): TenderTrack => (category === "edible" ? tenderTracks.fpo : tenderTracks.others);
