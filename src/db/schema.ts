/**
 * Database schema for the tender portal (PostgreSQL, Drizzle ORM).
 * After changing this file run `npm run db:generate` to create a migration.
 */
import { relations, sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());

/* ------------------------------------------------------------------ enums */

export const roleEnum = pgEnum("role", ["applicant", "admin"]);

export const applicantTypeEnum = pgEnum("applicant_type", [
  "fpo",
  "company",
  "llp",
  "partnership",
  "proprietorship",
  "cooperative",
  "ngo",
  "individual",
  "other",
]);

export const experienceEnum = pgEnum("tender_experience", ["fresher", "experienced"]);

/** "Any eatable product or current fuel energy". */
export const productCategoryEnum = pgEnum("product_category", [
  "edible",
  "fuel_energy",
  "water",
  "foods_raw",
  "land",
  "vehicles",
  "machinery",
  "other",
]);

export const contactChannelEnum = pgEnum("contact_channel", ["phone", "whatsapp", "email", "post"]);

export const registrationStatusEnum = pgEnum("registration_status", [
  "draft",
  "submitted",
  "under_review",
  "needs_changes",
  "approved",
  "rejected",
]);

export const tenderStatusEnum = pgEnum("tender_status", ["draft", "open", "closed", "awarded", "cancelled"]);

export const applicationStatusEnum = pgEnum("application_status", [
  // Filled in, waiting for the application fee to be paid online. Not yet sent to the team.
  "payment_pending",
  "submitted",
  "under_review",
  "shortlisted",
  "rejected",
  "awarded",
  "withdrawn",
]);

export const securityModeEnum = pgEnum("security_mode", ["emd", "bg"]);

export const documentKindEnum = pgEnum("document_kind", [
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
  "emd_proof",
  "bg_document",
  "lc_document",
  "tender_document",
  "other",
  // BPL family registration: ration card or other proof of BPL status, and an ID proof.
  "bpl_proof",
  "id_proof",
]);

/** Advisory Board and BPL family registrations: sent in by the public, then reviewed by an admin. */
export const requestStatusEnum = pgEnum("request_status", ["submitted", "under_review", "approved", "rejected"]);

export const complaintTopicEnum = pgEnum("complaint_topic", ["order", "payment", "tender", "registration", "donation", "product", "other"]);

export const complaintStatusEnum = pgEnum("complaint_status", ["received", "in_progress", "resolved"]);

export const advisorCategoryEnum = pgEnum("advisor_category", [
  "legal",
  "finance",
  "business",
  "agriculture",
  "export_import",
  "scientific_research",
  "other",
]);

/** How a family shows it is below the poverty line. */
export const bplProofEnum = pgEnum("bpl_proof", ["ration_card_aay", "ration_card_phh", "bpl_certificate", "income_certificate", "other"]);

export const activityTypeEnum = pgEnum("activity_type", ["status_change", "contact", "note", "email"]);

/* ---------------------------------------------------------------- tables */

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    passwordHash: text("password_hash").notNull(),
    role: roleEnum("role").notNull().default("applicant"),
    disabled: boolean("disabled").notNull().default(false),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("users_email_unique").on(sql`lower(${t.email})`)],
);

/** Sessions are looked up by the SHA-256 of the cookie token, so a database leak can't be replayed. */
export const sessions = pgTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    userAgent: text("user_agent"),
    ip: text("ip"),
    createdAt: createdAt(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const passwordResets = pgTable("password_resets", {
  id: text("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: createdAt(),
});

/** Fixed-window counters for login, sign-up and password-reset attempts. */
export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  resetAt: timestamp("reset_at", { withTimezone: true }).notNull(),
});

/** The vendor registration: one per user. */
export const profiles = pgTable(
  "profiles",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    registrationNo: text("registration_no").unique(),
    status: registrationStatusEnum("status").notNull().default("draft"),

    // Organisation or team
    applicantType: applicantTypeEnum("applicant_type"),
    applicantTypeOther: text("applicant_type_other"),
    organisationName: text("organisation_name"),
    teamName: text("team_name"),
    teamSize: integer("team_size"),
    registrationNumber: text("registration_number"),
    yearEstablished: integer("year_established"),
    fpoMemberCount: integer("fpo_member_count"),
    gstNumber: text("gst_number"),
    panNumber: text("pan_number"),

    // Contact
    contactPerson: text("contact_person"),
    designation: text("designation"),
    phone: text("phone"),
    whatsapp: text("whatsapp"),
    alternatePhone: text("alternate_phone"),
    addressLine1: text("address_line1"),
    addressLine2: text("address_line2"),
    city: text("city"),
    district: text("district"),
    state: text("state"),
    panchayat: text("panchayat"),
    pincode: text("pincode"),

    // Qualification and biodata
    dateOfBirth: text("date_of_birth"),
    qualification: text("qualification"),
    qualificationDetails: text("qualification_details"),
    biodata: text("biodata"),

    // Tender experience
    experience: experienceEnum("experience"),
    yearsExperience: integer("years_experience"),
    tendersParticipated: integer("tenders_participated"),
    tendersWon: integer("tenders_won"),
    experienceDetails: text("experience_details"),

    // What they supply, and how they work
    productCategories: productCategoryEnum("product_categories").array().notNull().default(sql`'{}'::product_category[]`),
    productDetails: text("product_details"),
    canFurnishEmdBg: boolean("can_furnish_emd_bg"),
    acceptsInlandLc: boolean("accepts_inland_lc"),
    annualTurnover: text("annual_turnover"),

    // Bank (for refunds of EMD)
    bankAccountName: text("bank_account_name"),
    bankName: text("bank_name"),
    bankIfsc: text("bank_ifsc"),

    preferredContact: contactChannelEnum("preferred_contact").array().notNull().default(sql`'{}'::contact_channel[]`),
    declarationAccepted: boolean("declaration_accepted").notNull().default(false),

    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    firstContactedAt: timestamp("first_contacted_at", { withTimezone: true }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    /** Shown to the applicant. */
    reviewNote: text("review_note"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("profiles_status_idx").on(t.status)],
);

export const referees = pgTable(
  "referees",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    position: integer("position").notNull(),
    name: text("name").notNull(),
    organisation: text("organisation"),
    designation: text("designation"),
    phone: text("phone").notNull(),
    email: text("email"),
    relationship: text("relationship"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("referees_user_position_unique").on(t.userId, t.position)],
);

export const tenders = pgTable(
  "tenders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    referenceNo: text("reference_no").notNull().unique(),
    title: text("title").notNull(),
    category: productCategoryEnum("category").notNull(),
    summary: text("summary").notNull(),
    description: text("description").notNull(),
    location: text("location"),
    quantity: text("quantity"),
    estimatedValue: numeric("estimated_value", { precision: 14, scale: 2 }),
    emdAmount: numeric("emd_amount", { precision: 14, scale: 2 }),
    bgPercent: numeric("bg_percent", { precision: 5, scale: 2 }),
    paymentTerms: text("payment_terms").notNull().default("Purchase order with 100% inland letter of credit (LC)"),
    completionDays: integer("completion_days"),
    eligibility: text("eligibility"),
    openingDate: timestamp("opening_date", { withTimezone: true }),
    closingDate: timestamp("closing_date", { withTimezone: true }).notNull(),
    status: tenderStatusEnum("status").notNull().default("draft"),
    /** When it was first opened for applications; vendors are emailed once, at that moment. */
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("tenders_status_idx").on(t.status, t.closingDate)],
);

/** A bid by a registered vendor on one tender. */
export const applications = pgTable(
  "applications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    applicationNo: text("application_no").notNull().unique(),
    tenderId: uuid("tender_id")
      .notNull()
      .references(() => tenders.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    status: applicationStatusEnum("status").notNull().default("submitted"),
    productCategory: productCategoryEnum("product_category").notNull(),
    productOffered: text("product_offered").notNull(),
    quotedAmount: numeric("quoted_amount", { precision: 14, scale: 2 }),
    /** "Time of finish": days needed to complete supply after the purchase order. */
    completionDays: integer("completion_days").notNull(),
    securityMode: securityModeEnum("security_mode").notNull(),
    securityAmount: numeric("security_amount", { precision: 14, scale: 2 }),
    securityReference: text("security_reference"),
    securityBank: text("security_bank"),
    acceptsInlandLc: boolean("accepts_inland_lc").notNull(),
    remarks: text("remarks"),
    reviewNote: text("review_note"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    uniqueIndex("applications_tender_user_unique").on(t.tenderId, t.userId),
    index("applications_user_idx").on(t.userId),
  ],
);

export const paymentStatusEnum = pgEnum("payment_status", ["created", "paid", "failed"]);

/** Online payments through Razorpay. One per tender application fee. Amounts are in paise. */
export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    applicationId: uuid("application_id").references(() => applications.id, { onDelete: "set null" }),
    purpose: text("purpose").notNull(),
    baseAmount: integer("base_amount").notNull(),
    gstAmount: integer("gst_amount").notNull(),
    amount: integer("amount").notNull(),
    currency: text("currency").notNull().default("INR"),
    status: paymentStatusEnum("status").notNull().default("created"),
    razorpayOrderId: text("razorpay_order_id").notNull().unique(),
    razorpayPaymentId: text("razorpay_payment_id"),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    createdAt: createdAt(),
  },
  (t) => [index("payments_application_idx").on(t.applicationId), index("payments_user_idx").on(t.userId)],
);

/** Registration for the Trust Advisory Board. No account needed. */
export const advisorRegistrations = pgTable(
  "advisor_registrations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    registrationNo: text("registration_no").notNull().unique(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    category: advisorCategoryEnum("category").notNull(),
    categoryOther: text("category_other"),
    /** power, water, food or foods. Empty on registrations made before the board was split by division. */
    division: text("division"),
    qualification: text("qualification").notNull(),
    termsAccepted: boolean("terms_accepted").notNull().default(false),
    status: requestStatusEnum("status").notNull().default("submitted"),
    /** Only admins see this. */
    adminNote: text("admin_note"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("advisor_registrations_status_idx").on(t.status, t.createdAt), index("advisor_registrations_phone_idx").on(t.phone)],
);

/** Registration of a family below the poverty line, for food and meals at ₹24. No account needed. */
export const bplRegistrations = pgTable(
  "bpl_registrations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    registrationNo: text("registration_no").notNull().unique(),
    headName: text("head_name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    address: text("address").notNull(),
    district: text("district").notNull(),
    state: text("state").notNull(),
    pincode: text("pincode").notNull(),
    familyMembers: integer("family_members").notNull(),
    proofType: bplProofEnum("proof_type").notNull(),
    proofNumber: text("proof_number"),
    /** The participating church that helped them register, if any. */
    churchName: text("church_name"),
    notes: text("notes"),
    declarationAccepted: boolean("declaration_accepted").notNull().default(false),
    status: requestStatusEnum("status").notNull().default("submitted"),
    adminNote: text("admin_note"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("bpl_registrations_status_idx").on(t.status, t.createdAt), index("bpl_registrations_phone_idx").on(t.phone)],
);

/** Complaint Cell: complaints from customers, vendors and anyone else. No account needed. */
export const complaints = pgTable(
  "complaints",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    complaintNo: text("complaint_no").notNull().unique(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    topic: complaintTopicEnum("topic").notNull(),
    /** The order, registration, tender or payment number it is about, if they have one. */
    referenceNo: text("reference_no"),
    message: text("message").notNull(),
    status: complaintStatusEnum("status").notNull().default("received"),
    /** Shown to the person when they check the current stage. */
    reply: text("reply"),
    /** Only admins see this. */
    adminNote: text("admin_note"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("complaints_status_idx").on(t.status, t.createdAt)],
);

export const documents = pgTable(
  "documents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** The applicant who owns it; null for tender documents. */
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
    applicationId: uuid("application_id").references(() => applications.id, { onDelete: "cascade" }),
    tenderId: uuid("tender_id").references(() => tenders.id, { onDelete: "cascade" }),
    advisorId: uuid("advisor_id").references(() => advisorRegistrations.id, { onDelete: "cascade" }),
    bplId: uuid("bpl_id").references(() => bplRegistrations.id, { onDelete: "cascade" }),
    kind: documentKindEnum("kind").notNull(),
    label: text("label"),
    originalName: text("original_name").notNull(),
    storageKey: text("storage_key").notNull().unique(),
    mimeType: text("mime_type").notNull(),
    size: integer("size").notNull(),
    uploadedBy: uuid("uploaded_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
  },
  (t) => [
    index("documents_user_idx").on(t.userId),
    index("documents_tender_idx").on(t.tenderId),
    index("documents_application_idx").on(t.applicationId),
    index("documents_advisor_idx").on(t.advisorId),
    index("documents_bpl_idx").on(t.bplId),
  ],
);

/** Everything that happens to a registration or bid: status changes, calls, WhatsApp messages, emails, letters. */
export const activities = pgTable(
  "activities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    applicationId: uuid("application_id").references(() => applications.id, { onDelete: "cascade" }),
    actorId: uuid("actor_id").references(() => users.id, { onDelete: "set null" }),
    type: activityTypeEnum("type").notNull(),
    channel: contactChannelEnum("channel"),
    message: text("message").notNull(),
    /** Shown to the applicant on their dashboard. */
    visibleToApplicant: boolean("visible_to_applicant").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [index("activities_user_idx").on(t.userId, t.createdAt)],
);

/** Running counters for human-readable numbers like MG-REG-2026-00001. */
export const counters = pgTable("counters", {
  key: text("key").primaryKey(),
  value: integer("value").notNull().default(0),
});

/* ------------------------------------------------------------- relations */

export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, { fields: [users.id], references: [profiles.userId] }),
  referees: many(referees),
  documents: many(documents),
  applications: many(applications),
}));

export const profilesRelations = relations(profiles, ({ one }) => ({
  user: one(users, { fields: [profiles.userId], references: [users.id] }),
}));

export const refereesRelations = relations(referees, ({ one }) => ({
  user: one(users, { fields: [referees.userId], references: [users.id] }),
}));

export const tendersRelations = relations(tenders, ({ many }) => ({
  applications: many(applications),
  documents: many(documents),
}));

export const applicationsRelations = relations(applications, ({ one, many }) => ({
  tender: one(tenders, { fields: [applications.tenderId], references: [tenders.id] }),
  user: one(users, { fields: [applications.userId], references: [users.id] }),
  documents: many(documents),
  payments: many(payments),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  user: one(users, { fields: [payments.userId], references: [users.id] }),
  application: one(applications, { fields: [payments.applicationId], references: [applications.id] }),
}));

export const advisorRegistrationsRelations = relations(advisorRegistrations, ({ many }) => ({
  documents: many(documents),
}));

export const bplRegistrationsRelations = relations(bplRegistrations, ({ many }) => ({
  documents: many(documents),
}));

export const documentsRelations = relations(documents, ({ one }) => ({
  user: one(users, { fields: [documents.userId], references: [users.id] }),
  advisor: one(advisorRegistrations, { fields: [documents.advisorId], references: [advisorRegistrations.id] }),
  bpl: one(bplRegistrations, { fields: [documents.bplId], references: [bplRegistrations.id] }),
  tender: one(tenders, { fields: [documents.tenderId], references: [tenders.id] }),
  application: one(applications, { fields: [documents.applicationId], references: [applications.id] }),
}));

export type User = typeof users.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type Referee = typeof referees.$inferSelect;
export type Tender = typeof tenders.$inferSelect;
export type Application = typeof applications.$inferSelect;
export type DocumentRow = typeof documents.$inferSelect;
export type Activity = typeof activities.$inferSelect;
export type AdvisorRegistration = typeof advisorRegistrations.$inferSelect;
export type BplRegistration = typeof bplRegistrations.$inferSelect;
