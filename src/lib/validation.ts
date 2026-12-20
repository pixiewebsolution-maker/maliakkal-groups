import { z } from "zod";
import { advisorCategories, advisorDivisions, applicantTypes, bplProofs, complaintTopics, contactChannels, productCategories, qualifications } from "./portal";

/** Turns FormData into a plain object. Blank fields become undefined; `multi` fields become arrays. */
export function formToObject(form: FormData, multi: string[] = []) {
  const out: Record<string, unknown> = {};
  for (const key of new Set(form.keys())) {
    if (key.startsWith("$ACTION")) continue;
    if (multi.includes(key)) {
      out[key] = form.getAll(key).filter((v) => typeof v === "string" && v !== "");
      continue;
    }
    const v = form.get(key);
    if (typeof v === "string") out[key] = v.trim() === "" ? undefined : v.trim();
  }
  for (const key of multi) out[key] ??= [];
  return out;
}

/** Field errors keyed by field name, as useActionState state. */
export type FieldErrors = Record<string, string>;
export type FormState = { ok?: boolean; message?: string; code?: string; errors?: FieldErrors; values?: Record<string, unknown> } | undefined;

export function zodErrors(err: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of err.issues) {
    const key = issue.path.join(".");
    out[key] ??= issue.message;
  }
  return out;
}

const text = (max: number) => z.string().max(max, `Keep this under ${max} characters.`);
const optText = (max: number) => text(max).optional();
/** A required text field: the same message whether it's empty or too short. */
const required = (max: number, msg: string, min = 1) =>
  z.string({ error: msg }).min(min, msg).max(max, `Keep this under ${max} characters.`);

/** Indian mobile or landline. Stored as +91XXXXXXXXXX when it's a 10-digit number. */
export const phone = z
  .string()
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => /^(\+?91)?[6-9]\d{9}$/.test(v) || /^\+?\d{8,15}$/.test(v), "Enter a valid phone number.")
  .transform((v) => (/^(\+?91)?[6-9]\d{9}$/.test(v) ? `+91${v.slice(-10)}` : v.startsWith("+") ? v : `+${v}`));

const intIn = (min: number, max: number, msg: string) => z.coerce.number({ error: msg }).int(msg).min(min, msg).max(max, msg);
const yesNo = z.enum(["yes", "no"]).transform((v) => v === "yes");

export const gstin = z
  .string()
  .transform((v) => v.toUpperCase().replace(/\s/g, ""))
  .refine((v) => /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v), "Enter a valid 15-character GSTIN, for example 32ABCDE1234F1Z5.");
export const pan = z
  .string()
  .transform((v) => v.toUpperCase().replace(/\s/g, ""))
  .refine((v) => /^[A-Z]{5}\d{4}[A-Z]$/.test(v), "Enter a valid PAN, for example ABCDE1234F.");
const ifsc = z
  .string()
  .transform((v) => v.toUpperCase().replace(/\s/g, ""))
  .refine((v) => /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v), "Enter a valid 11-character IFSC, for example SBIN0001234.");

export const passwordRule = z
  .string()
  .min(10, "Use at least 10 characters.")
  .max(128, "Use at most 128 characters.")
  .refine((v) => /[a-zA-Z]/.test(v) && /\d/.test(v), "Use letters and at least one number.");

export const signUpSchema = z
  .object({
    name: required(120, "Enter your full name.", 2),
    email: z.email("Enter a valid email address.").max(200).transform((v) => v.toLowerCase()),
    phone: z.string({ error: "Enter your mobile number." }).pipe(phone),
    password: z.string({ error: "Choose a password." }).pipe(passwordRule),
    confirm: z.string().default(""),
    terms: z.literal("on", { error: "Accept the terms to continue." }),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "The passwords don't match." });

export const loginSchema = z.object({
  email: z.email("Enter the email you registered with.").transform((v) => v.toLowerCase()),
  password: required(128, "Enter your password."),
});

/**
 * The vendor registration. Every field is optional so a draft can be saved;
 * `missingForSubmit` lists what is still needed before it can be submitted.
 */
export const profileSchema = z.object({
  applicantType: z.enum(Object.keys(applicantTypes) as [keyof typeof applicantTypes]).optional(),
  applicantTypeOther: optText(120),
  organisationName: optText(200),
  teamName: optText(200),
  teamSize: intIn(1, 100000, "Enter the number of people in your team.").optional(),
  registrationNumber: optText(100),
  yearEstablished: intIn(1900, new Date().getFullYear(), "Enter a year like 2018.").optional(),
  fpoMemberCount: intIn(1, 10000000, "Enter the number of farmer members.").optional(),
  gstNumber: gstin.optional(),
  panNumber: pan.optional(),

  contactPerson: optText(120),
  designation: optText(120),
  phone: phone.optional(),
  whatsapp: phone.optional(),
  alternatePhone: phone.optional(),
  addressLine1: optText(200),
  addressLine2: optText(200),
  city: optText(100),
  district: optText(100),
  state: optText(100),
  panchayat: optText(100),
  pincode: z
    .string()
    .refine((v) => /^[1-9]\d{5}$/.test(v), "Enter a 6-digit PIN code.")
    .optional(),

  dateOfBirth: z
    .string()
    .refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)), "Enter a valid date.")
    .optional(),
  qualification: z.enum(qualifications, { error: "Choose your highest qualification." }).optional(),
  qualificationDetails: optText(500),
  biodata: optText(3000),

  experience: z.enum(["fresher", "experienced"]).optional(),
  yearsExperience: intIn(0, 80, "Enter years of experience.").optional(),
  tendersParticipated: intIn(0, 100000, "Enter a number.").optional(),
  tendersWon: intIn(0, 100000, "Enter a number.").optional(),
  experienceDetails: optText(3000),

  productCategories: z.array(z.enum(Object.keys(productCategories) as [keyof typeof productCategories])).max(Object.keys(productCategories).length),
  productDetails: optText(2000),
  canFurnishEmdBg: yesNo.optional(),
  acceptsInlandLc: yesNo.optional(),
  annualTurnover: optText(100),

  bankAccountName: optText(120),
  bankName: optText(120),
  bankIfsc: ifsc.optional(),

  preferredContact: z.array(z.enum(Object.keys(contactChannels) as [keyof typeof contactChannels])).max(4),
  declarationAccepted: z.literal("on").optional(),

  // Two referees
  ref1Name: optText(120),
  ref1Organisation: optText(200),
  ref1Designation: optText(120),
  ref1Phone: phone.optional(),
  ref1Email: z.email("Enter a valid email address.").optional(),
  ref1Relationship: optText(120),
  ref2Name: optText(120),
  ref2Organisation: optText(200),
  ref2Designation: optText(120),
  ref2Phone: phone.optional(),
  ref2Email: z.email("Enter a valid email address.").optional(),
  ref2Relationship: optText(120),
});
export type ProfileInput = z.infer<typeof profileSchema>;

export const profileMultiFields = ["productCategories", "preferredContact"];

/** What still stops a registration from being submitted, as readable sentences keyed by field. */
export function missingForSubmit(v: ProfileInput): FieldErrors {
  const m: FieldErrors = {};
  const need = (key: keyof ProfileInput, msg: string) => {
    const val = v[key];
    if (val === undefined || val === null || (Array.isArray(val) && val.length === 0)) m[key] = msg;
  };
  need("applicantType", "Choose what kind of applicant you are.");
  if (v.applicantType === "other") need("applicantTypeOther", "Describe your organisation type.");
  if (v.applicantType !== "individual") need("organisationName", "Enter the name of your organisation or Farmer Producer Organisation (FPO).");
  need("teamName", "Enter your team name.");
  if (v.applicantType === "fpo") need("fpoMemberCount", "Enter the number of farmer members.");
  if (v.applicantType === "fpo" || v.applicantType === "company" || v.applicantType === "llp" || v.applicantType === "cooperative")
    need("registrationNumber", "Enter your registration number.");
  need("gstNumber", "Enter your GSTIN.");
  need("contactPerson", "Enter the contact person's name.");
  need("phone", "Enter a phone number.");
  need("addressLine1", "Enter your postal address.");
  need("city", "Enter your town or city.");
  need("state", "Enter your state.");
  need("district", "Enter your district.");
  need("panchayat", "Enter your panchayat, or your municipality or corporation.");
  need("pincode", "Enter your PIN code.");
  need("qualification", "Choose your highest qualification.");
  need("biodata", "Write a short biodata.");
  need("experience", "Say whether you are a fresher or experienced in tenders.");
  if (v.experience === "experienced") need("experienceDetails", "Describe the tenders or supplies you have handled.");
  need("productCategories", "Choose what you supply.");
  need("canFurnishEmdBg", "Say whether you can furnish an EMD or bank guarantee.");
  need("acceptsInlandLc", "Say whether you accept purchase orders with 100% inland LC.");
  need("preferredContact", "Choose at least one way for us to contact you.");
  need("ref1Name", "Enter the first referee's name.");
  need("ref1Phone", "Enter the first referee's phone number.");
  need("ref2Name", "Enter the second referee's name.");
  need("ref2Phone", "Enter the second referee's phone number.");
  if (v.ref1Phone && v.ref2Phone && v.ref1Phone === v.ref2Phone) m.ref2Phone = "The two referees need different phone numbers.";
  need("declarationAccepted", "Confirm the declaration.");
  return m;
}

export const applicationSchema = z.object({
  productCategory: z.enum(Object.keys(productCategories) as [keyof typeof productCategories], { error: "Choose the product type." }),
  productOffered: required(1000, "Describe the product you will supply.", 3),
  quotedAmount: z.coerce.number({ error: "Enter an amount in rupees." }).positive("Enter an amount in rupees.").max(1e12).optional(),
  completionDays: intIn(1, 3650, "Enter the number of days, from 1 to 3650."),
  securityMode: z.enum(["emd", "bg"], { error: "Choose EMD or bank guarantee." }),
  securityAmount: z.coerce.number({ error: "Enter an amount in rupees." }).positive("Enter an amount in rupees.").max(1e12).optional(),
  securityReference: optText(120),
  securityBank: optText(120),
  acceptsInlandLc: z.literal("yes", { error: "Tenders are paid by purchase order with 100% inland LC. Confirm you accept this." }),
  remarks: optText(2000),
  declaration: z.literal("on", { error: "Confirm the declaration." }),
});

export const tenderSchema = z
  .object({
    referenceNo: text(60)
      .regex(/^[A-Za-z0-9._-]+$/, "Use letters, numbers, dots, dashes or underscores only, for example MG-TND-2026-01.")
      .optional(),
    title: required(200, "Enter a title.", 5),
    category: z.enum(Object.keys(productCategories) as [keyof typeof productCategories], { error: "Choose a category." }),
    summary: required(400, "Write a one or two line summary.", 10),
    description: required(20000, "Describe the tender.", 20),
    location: optText(200),
    quantity: optText(200),
    estimatedValue: z.coerce.number().nonnegative().max(1e12).optional(),
    emdAmount: z.coerce.number().nonnegative().max(1e12).optional(),
    bgPercent: z.coerce.number().min(0).max(100).optional(),
    paymentTerms: optText(300),
    completionDays: intIn(1, 3650, "Enter the number of days.").optional(),
    eligibility: optText(5000),
    openingDate: z
      .string()
      .refine((v) => !Number.isNaN(Date.parse(v)), "Choose a valid date and time.")
      .optional(),
    closingDate: z.string({ error: "Choose the closing date." }),
    status: z.enum(["draft", "open", "closed", "awarded", "cancelled"], { error: "Choose a status." }),
  })
  .refine((v) => !Number.isNaN(Date.parse(v.closingDate)), { path: ["closingDate"], message: "Choose the closing date." });

/* -------------------------------------------- Advisory Board and BPL families */

const optEmail = z
  .union([z.literal(""), z.email("Enter a valid email address, or leave it blank.").max(200)])
  .optional()
  .transform((v) => (v ? v.toLowerCase() : undefined));

export const advisorSchema = z
  .object({
    name: required(120, "Enter your full name.", 2),
    phone: z.string({ error: "Enter your mobile number." }).pipe(phone),
    email: optEmail,
    category: z.enum(Object.keys(advisorCategories) as [keyof typeof advisorCategories], { error: "Choose the advisor category that suits you." }),
    categoryOther: optText(120),
    division: z.enum(Object.keys(advisorDivisions) as [keyof typeof advisorDivisions], { error: "Choose the division you want to advise." }),
    qualification: required(200, "Enter your educational qualification.", 2),
    terms: z.literal("on", { error: "Read and accept the terms and conditions to continue." }),
  })
  .refine((v) => v.category !== "other" || !!v.categoryOther, { path: ["categoryOther"], message: "Tell us your area of advice." });

export const bplSchema = z.object({
  headName: required(120, "Enter the name of the head of the family.", 2),
  phone: z.string({ error: "Enter a mobile number we can call." }).pipe(phone),
  email: optEmail,
  address: required(400, "Enter your house name or number, street and village or town.", 5),
  district: required(80, "Enter your district.", 2),
  state: required(80, "Enter your state.", 2),
  pincode: z.string({ error: "Enter your PIN code." }).regex(/^\d{6}$/, "Enter your 6-digit PIN code."),
  familyMembers: intIn(1, 30, "Enter how many people live in your family, from 1 to 30."),
  proofType: z.enum(Object.keys(bplProofs) as [keyof typeof bplProofs], { error: "Choose the proof you have." }),
  proofNumber: optText(60),
  churchName: optText(160),
  notes: optText(1000),
  declaration: z.literal("on", { error: "Confirm the details are true to continue." }),
});

/* ---------------------------------------------------------- complaint cell */

export const complaintSchema = z.object({
  name: required(120, "Enter your full name.", 2),
  phone: z.string({ error: "Enter a mobile number we can call." }).pipe(phone),
  email: optEmail,
  topic: z.enum(Object.keys(complaintTopics) as (keyof typeof complaintTopics)[], { error: "Choose what your complaint is about." }),
  referenceNo: optText(80),
  message: required(3000, "Tell us what happened, in a few words or more.", 10),
});
