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

/** What a tender is for. The order here is the order in forms. */
export const productCategories = {
  edible: "Food (Ready to Eat & Drink)",
  foods_raw: "Raw materials for Foods (Ready to Cook)",
  fuel_energy: "Electricity",
  water: "Water",
  land: "Land",
  vehicles: "Vehicles",
  machinery: "Machinery",
  other: "Other materials and services",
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
  kinds.push("gst_certificate");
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
const LC_PAYMENT =
  "100% payment secured through an Inland Letter of Credit (LC) issued by our bank, subject to the agreed banking terms.";
const FEE_TERM: [string, string] = [
  "Application fee",
  `Each tender application costs ${FEE_TEXT}, paid online. The fee is not refunded.`,
];
/** Compulsory for every vendor, on every kind of tender. */
const INSURANCE_TERM: [string, string] = [
  "Insurance (compulsory)",
  "Insurance is compulsory. You must insure everything connected with your work for us, such as your premises, machinery, materials, stock, goods on the way to us, and the people who work for you. Arrange and pay for this insurance yourself, keep it valid until the work is complete, and show the policy whenever we ask. Any loss or damage that is not insured is your responsibility.",
];
const COMMON_TERMS: [string, string][] = [
  ["True information", "Every detail and document you give must be true. A false detail can lead to your application or order being cancelled."],
  ["Our decision", `We reply to every application within ${REPLY_DAYS} days. Maliakkal Groups may accept or reject any application.`],
  ["Each tender's own terms", "Each tender notice and purchase order can add its own terms. Where they differ from these, the tender notice and purchase order apply."],
];

/** The five Food products (ready to eat and drink) that FPO make for us. */
export const foodProducts = ["Herbal immunity tea", "Herbal black coffee (made from dried jackfruit seeds)", "Noodles", "Pickle", "Dehydrated mixed fruits"] as const;

/**
 * The five kinds of tender, each with its own page and its own terms and conditions.
 * A tender's category decides which terms apply when someone applies.
 */
export const tenderTracks = {
  fpo: {
    key: "fpo",
    name: "Tender for FPO (Farmer Producer Organisation)",
    short: "FPO tenders for Food (Ready to Eat & Drink)",
    sub: "Food (Ready to Eat & Drink)",
    cta: "View FPO Tenders for Food (Ready to Eat & Drink)",
    href: "/tenders/fpo",
    categories: ["edible"] as ProductCategory[],
    intro:
      "For FPO (Farmer Producer Organisations) that make our five Food (Ready to Eat & Drink) products. We pay a fair price, and payment is secured by an Inland Letter of Credit.",
    points: [
      ["Fair price", "We will provide the verified production cost plus a 50% profit margin."],
      ["Eligible food products", `${foodProducts.join(", ").replace(/, ([^,]*)$/, " and $1")}.`],
      ["Secure payment", LC_PAYMENT],
      ["Consultancy & Technical Support", "Available upon request."],
    ] as [string, string][],
    /** Shown on the FPO page and in the FPO tender application form. */
    benefits: [
      "If you produce under our supervision and control, we give you the organic pesticides, technology, machinery and fertilisers you need, on approved requests.",
      "We buy your products at the verified production cost plus a 50% profit margin.",
      "Anyone who wants to take part in the projects can invest in shares. The proposed share value ranges from 1.24 paise to ₹1.24 lakh per share.",
      "If you don't have a project yet, we will offer you a suitable one.",
      "Food (Ready to Eat & Drink) & Foods (Ready to Cook) are the projects running now.",
      "Every manufacturing unit is watched by CCTV cameras.",
      "Taking or using water from streams or other water sources without permission is not allowed.",
    ],
    terms: [
      ["Who can apply", "Registered FPO (Farmer Producer Organisations) and farmers' groups, including new FPO."],
      [
        "What you can supply",
        `Only the five Food (Ready to Eat & Drink) products: ${foodProducts.join(", ").toLowerCase().replace(/, ([^,]*)$/, " and $1")}. Raw materials for Foods (Ready to Cook) are bought through the Foods (Ready to Cook) raw materials tender.`,
      ],
      ["Price", "We pay the verified production cost plus a 50% profit margin. Give your production cost with your offer. Our team will check how it was worked out."],
      ["Quality", "Products must match the quality, quantity and packing in the tender. We prefer natural and organic ingredients, free from harmful chemicals. Each lot may be tested before we accept it, and a lot that fails can be returned."],
      ["Payment", `Payment is made against our purchase order: ${LC_PAYMENT.charAt(0).toLowerCase()}${LC_PAYMENT.slice(1)}`],
      INSURANCE_TERM,
      FEE_TERM,
      ["EMD or bank guarantee", "If a tender asks for an EMD or a bank guarantee, give it as stated in that tender."],
      ["Delivery", "Deliver to the place and within the time stated in the tender and the purchase order."],
      ["Supervision and CCTV", "Production is carried out under our approved supervision and quality control. Every manufacturing unit is watched by CCTV cameras."],
      ["Water sources", "Taking or using water from streams or other water sources without permission is not allowed."],
      ["Consultancy and technical support", "Consultancy and technical support are available upon request."],
      ...COMMON_TERMS,
    ] as [string, string][],
  },
  foods: {
    key: "foods",
    name: "Tender for Foods (Ready to Cook) – Raw Materials",
    short: "Foods (Ready to Cook) raw material tenders",
    sub: "Foods (Ready to Cook) raw materials",
    cta: "View Foods (Ready to Cook) raw material tenders",
    href: "/tenders/foods-raw-materials",
    categories: ["foods_raw"] as ProductCategory[],
    intro:
      "For farmers, FPO (Farmer Producer Organisations) and suppliers who supply the raw materials for Foods (Ready to Cook): millets, rice, wheat, vegetables and fruits.",
    points: [
      ["What we buy", "Foods (Ready to Cook) raw materials: millets, rice, wheat, vegetables and fruits."],
      ["Bank guarantee", "Suppliers give a bank guarantee equal to 100% of the total project cost."],
      ["Secure payment", LC_PAYMENT],
      ["Quality checked", "Each lot is checked before we accept it."],
    ] as [string, string][],
    terms: [
      ["Who can apply", "Farmers' groups, FPO (Farmer Producer Organisations), companies, firms and individuals registered as vendors, who grow or supply food raw materials."],
      ["What you can supply", "The raw materials needed to make Foods (Ready to Cook), such as millets, rice, wheat, vegetables and fruits, as listed in each tender."],
      ["Bank guarantee", "Give a bank guarantee equal to 100% of the total project cost, as stated in the tender, before the purchase order is issued."],
      ["Quality", "Raw materials must match the quality, quantity and packing in the tender, and be free from harmful chemicals. Each lot may be tested before we accept it, and a lot that fails can be returned."],
      ["Price", "Quote a firm price that includes transport to the delivery place, unless the tender says otherwise."],
      ["Payment", `Payment is made against our purchase order: ${LC_PAYMENT.charAt(0).toLowerCase()}${LC_PAYMENT.slice(1)}`],
      INSURANCE_TERM,
      FEE_TERM,
      ["Delivery", "Deliver to the place and within the time stated in the tender and the purchase order."],
      ...COMMON_TERMS,
    ] as [string, string][],
  },
  power: {
    key: "power",
    name: "Tender for Power (Electricity)",
    short: "power (electricity) tenders",
    sub: "Solar, wind, generators and energy storage",
    cta: "View power tenders",
    href: "/tenders/power",
    categories: ["fuel_energy"] as ProductCategory[],
    intro:
      "For companies, firms and contractors who can supply, install and maintain electricity for our projects: solar, wind, battery generators such as the E-Generator, and energy storage.",
    points: [
      ["What we buy", "Solar, wind, battery generators and energy storage."],
      ["Work covered", "Supply, installation, testing, training and maintenance."],
      ["Secure payment", LC_PAYMENT],
      ["Safety first", "Electrical work must meet the safety rules and Indian standards."],
    ] as [string, string][],
    terms: [
      ["Who can apply", "Companies, firms, contractors and individuals registered as vendors, who can supply, install or maintain electricity generation and storage."],
      ["PAN and GST", "You need a PAN to apply, and a valid GST registration where the law requires one."],
      ["What the work covers", "Each tender says what is needed: supply, installation, testing, training, maintenance, or a mix of these."],
      ["Price", "Quote a firm price that includes taxes, transport and installation where they apply, unless the tender says otherwise. Your price must stay valid for the time stated in the tender."],
      ["Standards and safety", "Equipment must meet the Indian standards that apply to it. Electrical work must be done by a licensed electrical contractor and follow the Central Electricity Authority safety regulations."],
      ["Warranty and service", "State the warranty and after-sales service you give with your offer, including for batteries and panels."],
      ["EMD or bank guarantee", "Give the EMD or bank guarantee stated in the tender. It is returned to applicants who are not selected."],
      ["Payment", `Payment is made against our purchase order: ${LC_PAYMENT.charAt(0).toLowerCase()}${LC_PAYMENT.slice(1)}`],
      INSURANCE_TERM,
      FEE_TERM,
      ["Time to finish", "Finish the work within the time stated in the tender and the purchase order. A delay can lead to the order being cancelled."],
      ...COMMON_TERMS,
    ] as [string, string][],
  },
  water: {
    key: "water",
    name: "Tender for Water",
    short: "water tenders",
    sub: "Drinking water machines, purification and bottling",
    cta: "View water tenders",
    href: "/tenders/water",
    categories: ["water"] as ProductCategory[],
    intro:
      "For companies, firms and contractors who can supply, install and maintain what our water project needs: atmospheric water generators (AWG), water purification, and bottling.",
    points: [
      ["What we buy", "Drinking water machines (AWG), purification and bottling."],
      ["Work covered", "Supply, installation, testing, training and maintenance."],
      ["Secure payment", LC_PAYMENT],
      ["Safe water", "Drinking water must meet the Indian standard IS 10500."],
    ] as [string, string][],
    terms: [
      ["Who can apply", "Companies, firms, contractors and individuals registered as vendors, who can supply, install or maintain drinking water machines, purification or bottling."],
      ["PAN and GST", "You need a PAN to apply, and a valid GST registration where the law requires one."],
      ["What the work covers", "Each tender says what is needed: supply, installation, testing, training, maintenance, or a mix of these."],
      ["Price", "Quote a firm price that includes taxes, transport and installation where they apply, unless the tender says otherwise. Your price must stay valid for the time stated in the tender."],
      ["Water quality", "Drinking water must meet the Indian standard for drinking water (IS 10500). Packaged drinking water must also meet IS 14543 and carry a BIS licence where the law requires one."],
      ["Water sources", "Taking or using water from streams or other water sources without permission is not allowed."],
      ["Warranty and service", "State the warranty and after-sales service you give with your offer, including filter changes."],
      ["EMD or bank guarantee", "Give the EMD or bank guarantee stated in the tender. It is returned to applicants who are not selected."],
      ["Payment", `Payment is made against our purchase order: ${LC_PAYMENT.charAt(0).toLowerCase()}${LC_PAYMENT.slice(1)}`],
      INSURANCE_TERM,
      FEE_TERM,
      ["Time to finish", "Finish the work within the time stated in the tender and the purchase order. A delay can lead to the order being cancelled."],
      ...COMMON_TERMS,
    ] as [string, string][],
  },
  others: {
    key: "others",
    name: "Tender for Others",
    short: "other tenders",
    sub: "Land, vehicles, machinery and more",
    cta: "View other tenders",
    href: "/tenders/others",
    categories: ["land", "vehicles", "machinery", "other"] as ProductCategory[],
    intro:
      "For companies, firms, contractors and individuals who can meet the other needs of our projects: land, vehicles, machinery, and other materials and services.",
    points: [
      ["Land", "Land for our projects."],
      ["Vehicles", "Vehicles for transport and delivery."],
      ["Machinery", "Machines for making, processing and packing."],
      ["Other materials and services", "Anything else our projects need."],
    ] as [string, string][],
    terms: [
      ["Who can apply", "Companies, firms, contractors and individuals registered as vendors, who can supply or provide land, vehicles, machinery, or other materials and services."],
      ["PAN and GST", "You need a PAN to apply, and a valid GST registration where the law requires one."],
      ["What the work covers", "Each tender says what is needed: supply, installation, testing, training, maintenance, sale or lease, or a mix of these."],
      ["Price", "Quote a firm price that includes taxes, transport and installation where they apply, unless the tender says otherwise. Your price must stay valid for the time stated in the tender."],
      ["Standards and safety", "Vehicles and machinery must meet the Indian standards and safety rules that apply to them."],
      ["Land", "Land offered must have a clear title and the documents the tender asks for."],
      ["Warranty and service", "For vehicles and machinery, state the warranty and after-sales service you give with your offer."],
      ["EMD or bank guarantee", "Give the EMD or bank guarantee stated in the tender. It is returned to applicants who are not selected."],
      ["Payment", `Payment is made against our purchase order: ${LC_PAYMENT.charAt(0).toLowerCase()}${LC_PAYMENT.slice(1)}`],
      INSURANCE_TERM,
      FEE_TERM,
      ["Time to finish", "Finish the work within the time stated in the tender and the purchase order. A delay can lead to the order being cancelled."],
      ...COMMON_TERMS,
    ] as [string, string][],
  },
} as const;

export type TenderTrack = (typeof tenderTracks)[keyof typeof tenderTracks];

/** Which terms apply to a tender in this category. */
export const trackFor = (category: ProductCategory): TenderTrack =>
  category === "edible"
    ? tenderTracks.fpo
    : category === "foods_raw"
      ? tenderTracks.foods
      : category === "fuel_energy"
        ? tenderTracks.power
        : category === "water"
          ? tenderTracks.water
          : tenderTracks.others;
