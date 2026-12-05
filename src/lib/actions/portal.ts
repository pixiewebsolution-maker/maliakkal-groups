"use server";

import { and, eq, inArray, isNull, ne, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { activities, applications, documents, payments, profiles, referees, tenders } from "@/db/schema";
import { announceApplication, markPaymentPaid } from "@/lib/server/application-fee";
import { RazorpayError, createOrder, razorpayEnabled, razorpayKeyId, verifyPaymentSignature } from "@/lib/server/razorpay";
import { requireUser } from "@/lib/server/auth";
import { canApply, canEditRegistration, isTenderOpen, opensLater } from "@/lib/server/data";
import { sendMail, siteUrl } from "@/lib/server/mail";
import { nextNumber } from "@/lib/server/numbers";
import { rateLimit } from "@/lib/server/rate-limit";
import { storage } from "@/lib/server/storage";
import { UploadError, isFile, saveUpload } from "@/lib/server/uploads";
import {
  APPLICATION_FEE,
  REPLY_DAYS,
  contactWays,
  documentKinds,
  profileDocumentKinds,
  requiredDocuments,
  type DocumentKind,
} from "@/lib/portal";
import {
  applicationSchema,
  formToObject,
  missingForSubmit,
  profileMultiFields,
  profileSchema,
  zodErrors,
  type FormState,
} from "@/lib/validation";
import { site } from "@/lib/site";

/* ---------------------------------------------------------- registration */

export async function saveRegistration(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("/portal/registration");
  const intent = form.get("intent") === "submit" ? "submit" : "draft";
  const values = formToObject(form, profileMultiFields);

  const current = await db.query.profiles.findFirst({ where: eq(profiles.userId, user.id) });
  if (current && !canEditRegistration(current.status)) {
    return { message: `Your registration is ${current.status.replace("_", " ")} and can't be changed now. Call ${site.phone} if something is wrong.` };
  }

  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) {
    return { errors: zodErrors(parsed.error), values, message: "Some answers need fixing. They're marked below." };
  }
  const v = parsed.data;

  const fields = {
    applicantType: v.applicantType ?? null,
    applicantTypeOther: v.applicantType === "other" ? (v.applicantTypeOther ?? null) : null,
    organisationName: v.organisationName ?? null,
    teamName: v.teamName ?? null,
    teamSize: v.teamSize ?? null,
    registrationNumber: v.registrationNumber ?? null,
    yearEstablished: v.yearEstablished ?? null,
    fpoMemberCount: v.applicantType === "fpo" ? (v.fpoMemberCount ?? null) : null,
    gstNumber: v.gstNumber ?? null,
    panNumber: v.panNumber ?? null,
    contactPerson: v.contactPerson ?? null,
    designation: v.designation ?? null,
    phone: v.phone ?? null,
    whatsapp: v.whatsapp ?? null,
    alternatePhone: v.alternatePhone ?? null,
    addressLine1: v.addressLine1 ?? null,
    addressLine2: v.addressLine2 ?? null,
    city: v.city ?? null,
    district: v.district ?? null,
    state: v.state ?? null,
    panchayat: v.panchayat ?? null,
    pincode: v.pincode ?? null,
    dateOfBirth: v.dateOfBirth ?? null,
    qualification: v.qualification ?? null,
    qualificationDetails: v.qualificationDetails ?? null,
    biodata: v.biodata ?? null,
    experience: v.experience ?? null,
    yearsExperience: v.yearsExperience ?? null,
    tendersParticipated: v.experience === "experienced" ? (v.tendersParticipated ?? null) : null,
    tendersWon: v.experience === "experienced" ? (v.tendersWon ?? null) : null,
    experienceDetails: v.experience === "experienced" ? (v.experienceDetails ?? null) : null,
    productCategories: v.productCategories,
    productDetails: v.productDetails ?? null,
    canFurnishEmdBg: v.canFurnishEmdBg ?? null,
    acceptsInlandLc: v.acceptsInlandLc ?? null,
    annualTurnover: v.annualTurnover ?? null,
    bankAccountName: v.bankAccountName ?? null,
    bankName: v.bankName ?? null,
    bankIfsc: v.bankIfsc ?? null,
    preferredContact: v.preferredContact,
    declarationAccepted: v.declarationAccepted === "on",
  };

  const refs = ([1, 2] as const)
    .map((n) => ({
      position: n,
      name: v[`ref${n}Name`],
      organisation: v[`ref${n}Organisation`] ?? null,
      designation: v[`ref${n}Designation`] ?? null,
      phone: v[`ref${n}Phone`],
      email: v[`ref${n}Email`] ?? null,
      relationship: v[`ref${n}Relationship`] ?? null,
    }))
    .filter((r): r is typeof r & { name: string; phone: string } => !!r.name && !!r.phone);

  if (intent === "submit") {
    const missing = missingForSubmit(v);
    const docs = await db
      .select({ kind: documents.kind })
      .from(documents)
      .where(and(eq(documents.userId, user.id), isNull(documents.applicationId)));
    const have = new Set(docs.map((d) => d.kind));
    const missingDocs = requiredDocuments(v).filter((k) => !have.has(k));
    if (Object.keys(missing).length || missingDocs.length) {
      if (!(await persist(user.id, fields, refs))) return lockedMessage;
      const docText = missingDocs.length ? ` Upload: ${missingDocs.map((k) => documentKinds[k]).join(", ")}.` : "";
      return {
        errors: missing,
        values,
        message: `Your answers are saved, but the registration isn't complete yet.${Object.keys(missing).length ? " Fill in the fields marked below." : ""}${docText}`,
      };
    }
  }

  if (!(await persist(user.id, fields, refs))) return lockedMessage;

  if (intent === "submit") {
    const resubmit = current?.status === "needs_changes";
    const newNo = current?.registrationNo ? null : await nextNumber("REG");
    // Only one submit wins, even on a double click: the status must still be editable.
    const [done] = await db
      .update(profiles)
      .set({ status: "submitted", registrationNo: sql`coalesce(${profiles.registrationNo}, ${newNo})`, submittedAt: new Date() })
      .where(and(eq(profiles.userId, user.id), inArray(profiles.status, [...EDITABLE])))
      .returning({ registrationNo: profiles.registrationNo });
    if (!done) redirect("/portal");
    const registrationNo = done.registrationNo ?? "";
    await db.insert(activities).values({
      userId: user.id,
      actorId: user.id,
      type: "status_change",
      message: resubmit ? "Registration submitted again after changes." : "Registration submitted.",
      visibleToApplicant: true,
    });
    const ways = contactWays(v.preferredContact);
    await sendMail({
      to: user.email,
      subject: `Registration received: ${registrationNo}`,
      text: `Hello ${user.name},\n\nThank you for registering with Maliakkal Groups. Your registration number is ${registrationNo}.\n\nOur team will check your details and documents and contact you within ${REPLY_DAYS} days by ${ways}.\n\nYou can follow your registration here:\n${siteUrl()}/portal`,
    });
    if (process.env.ADMIN_NOTIFY_EMAIL) {
      await sendMail({
        to: process.env.ADMIN_NOTIFY_EMAIL,
        subject: `New tender registration ${registrationNo}: ${v.organisationName ?? user.name}`,
        text: `${user.name} (${user.email}, ${v.phone ?? user.phone}) submitted registration ${registrationNo}${resubmit ? " again after changes" : ""}.\n\nPlease contact them within ${REPLY_DAYS} days.\n${siteUrl()}/admin/registrations/${user.id}`,
      });
    }
    revalidatePath("/portal", "layout");
    redirect("/portal?submitted=1");
  }

  revalidatePath("/portal", "layout");
  return { ok: true, message: "Saved. You can come back and finish later.", values };
}

const EDITABLE = ["draft", "needs_changes"] as const;
class Locked extends Error {}

/** Saves the answers, but only while the registration is still editable. Returns false if it was locked meanwhile. */
async function persist(
  userId: string,
  fields: Partial<typeof profiles.$inferInsert>,
  refs: { position: 1 | 2; name: string; phone: string; organisation: string | null; designation: string | null; email: string | null; relationship: string | null }[],
) {
  try {
    await db.transaction(async (tx) => {
      const saved = await tx
        .insert(profiles)
        .values({ userId, ...fields })
        .onConflictDoUpdate({ target: profiles.userId, set: fields, setWhere: inArray(profiles.status, [...EDITABLE]) })
        .returning({ userId: profiles.userId });
      if (!saved.length) throw new Locked();
      await tx.delete(referees).where(eq(referees.userId, userId));
      if (refs.length) await tx.insert(referees).values(refs.map((r) => ({ ...r, userId })));
    });
    return true;
  } catch (err) {
    if (err instanceof Locked) return false;
    throw err;
  }
}

const lockedMessage = { message: `Your registration is with our team and can't be changed now. Call ${site.phone} if something is wrong.` };

export async function uploadDocument(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("/portal/registration");
  const profile = await db.query.profiles.findFirst({ where: eq(profiles.userId, user.id), columns: { status: true } });
  if (profile && !canEditRegistration(profile.status)) return { message: "Your registration is with our team, so documents can't be changed now." };

  const kind = String(form.get("kind") ?? "") as DocumentKind;
  if (!profileDocumentKinds.includes(kind)) return { errors: { kind: "Choose what this document is." } };
  const file = form.get("file");
  if (!isFile(file)) return { errors: { file: "Choose a file to upload." } };

  const limit = await rateLimit(`upload:${user.id}`, 60, 60 * 60);
  if (!limit.ok) return { message: `Too many uploads. Try again in ${limit.retryInMinutes} minutes.` };

  const count = await db.$count(documents, and(eq(documents.userId, user.id), isNull(documents.applicationId)));
  if (count >= 40) return { message: "You've reached the limit of 40 documents. Remove one you don't need first." };

  try {
    const saved = await saveUpload(file, {
      kind,
      userId: user.id,
      uploadedBy: user.id,
      label: String(form.get("label") ?? "").trim() || null,
      imagesOnly: kind === "profile_photo",
    });
    // A new profile photo replaces the old one, but only once the new one is safely stored.
    if (kind === "profile_photo") await removeDocs(user.id, "profile_photo", saved.id);
  } catch (err) {
    if (err instanceof UploadError) return { errors: { file: err.message } };
    throw err;
  }
  revalidatePath("/portal/registration");
  return { ok: true, message: `${documentKinds[kind]} uploaded.` };
}

async function removeDocs(userId: string, kind: DocumentKind, keepId: string) {
  const old = await db
    .delete(documents)
    .where(and(eq(documents.userId, userId), eq(documents.kind, kind), isNull(documents.applicationId), ne(documents.id, keepId)))
    .returning({ key: documents.storageKey });
  await Promise.all(old.map((d) => storage().remove(d.key).catch(() => {})));
}

export async function deleteDocument(form: FormData) {
  const user = await requireUser("/portal/registration");
  const id = String(form.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const profile = await db.query.profiles.findFirst({ where: eq(profiles.userId, user.id), columns: { status: true } });
  if (profile && !canEditRegistration(profile.status)) return;
  const [doc] = await db
    .delete(documents)
    .where(and(eq(documents.id, id), eq(documents.userId, user.id), isNull(documents.applicationId)))
    .returning({ key: documents.storageKey });
  if (doc) await storage().remove(doc.key).catch(() => {});
  revalidatePath("/portal/registration");
}

/* ---------------------------------------------------------- applications */

export async function applyToTender(_prev: FormState, form: FormData): Promise<FormState> {
  const tenderId = String(form.get("tenderId") ?? "");
  const user = await requireUser("/tenders");
  if (!/^[0-9a-f-]{36}$/i.test(tenderId)) return { message: "This tender could not be found." };

  const [tender, profile, existing] = await Promise.all([
    db.query.tenders.findFirst({ where: eq(tenders.id, tenderId) }),
    db.query.profiles.findFirst({ where: eq(profiles.userId, user.id), columns: { status: true } }),
    db.query.applications.findFirst({ where: and(eq(applications.tenderId, tenderId), eq(applications.userId, user.id)), columns: { id: true } }),
  ]);
  if (!tender || !isTenderOpen(tender)) {
    return { message: tender && opensLater(tender) ? "Applications for this tender haven't opened yet." : "This tender is closed for applications." };
  }
  if (!profile || !canApply(profile.status)) return { message: "Submit your vendor registration before applying for tenders." };
  if (existing) redirect(`/portal/applications/${existing.id}`);

  const values = formToObject(form);
  const parsed = applicationSchema.safeParse(values);
  if (!parsed.success) return { errors: zodErrors(parsed.error), values, message: "Some answers need fixing. They're marked below." };
  const v = parsed.data;

  const proof = form.get("securityProof");
  const extras = form.getAll("supporting").filter(isFile).slice(0, 5);
  if (!isFile(proof)) {
    return {
      errors: { securityProof: v.securityMode === "bg" ? "Upload the bank guarantee." : "Upload proof of the EMD payment." },
      values,
    };
  }

  // With online payment switched on, the application waits for the fee before it goes to the team.
  const needsFee = razorpayEnabled();
  const applicationNo = await nextNumber("BID");
  const [app] = await db
    .insert(applications)
    .values({
      applicationNo,
      tenderId,
      userId: user.id,
      status: needsFee ? "payment_pending" : "submitted",
      productCategory: v.productCategory,
      productOffered: v.productOffered,
      quotedAmount: v.quotedAmount?.toFixed(2) ?? null,
      completionDays: v.completionDays,
      securityMode: v.securityMode,
      securityAmount: v.securityAmount?.toFixed(2) ?? null,
      securityReference: v.securityReference ?? null,
      securityBank: v.securityBank ?? null,
      acceptsInlandLc: true,
      remarks: v.remarks ?? null,
    })
    .onConflictDoNothing()
    .returning();
  if (!app) return { message: "You've already applied for this tender." };

  try {
    await saveUpload(proof, {
      kind: v.securityMode === "bg" ? "bg_document" : "emd_proof",
      userId: user.id,
      applicationId: app.id,
      uploadedBy: user.id,
    });
    for (const f of extras) await saveUpload(f, { kind: "other", userId: user.id, applicationId: app.id, uploadedBy: user.id, label: "Supporting document" });
  } catch (err) {
    // Roll back the application so they can try again with a valid file.
    const docs = await db.delete(documents).where(eq(documents.applicationId, app.id)).returning({ key: documents.storageKey });
    await Promise.all(docs.map((d) => storage().remove(d.key).catch(() => {})));
    await db.delete(applications).where(eq(applications.id, app.id));
    if (err instanceof UploadError) return { errors: { securityProof: err.message }, values };
    throw err;
  }

  revalidatePath("/portal", "layout");
  if (needsFee) redirect(`/portal/applications/${app.id}?pay=1`);
  await announceApplication(app.id);
  redirect(`/portal/applications/${app.id}?new=1`);
}

export async function withdrawApplication(form: FormData) {
  const user = await requireUser("/portal/applications");
  const id = String(form.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const [app] = await db
    .update(applications)
    .set({ status: "withdrawn" })
    .where(and(eq(applications.id, id), eq(applications.userId, user.id), inArray(applications.status, ["submitted", "payment_pending"])))
    .returning({ id: applications.id, applicationNo: applications.applicationNo });
  if (app) {
    await db.insert(activities).values({
      userId: user.id,
      applicationId: app.id,
      actorId: user.id,
      type: "status_change",
      message: `Application ${app.applicationNo} withdrawn.`,
      visibleToApplicant: true,
    });
  }
  revalidatePath("/portal", "layout");
}

export type PaymentStart =
  | { ok: true; keyId: string; orderId: string; amount: number; description: string; name: string; email: string; phone: string }
  | { ok: false; message: string };

/** Opens a Razorpay order for an application's fee (or reuses the open one). */
export async function startApplicationPayment(applicationId: string): Promise<PaymentStart> {
  const user = await requireUser("/portal/applications");
  if (!razorpayEnabled()) return { ok: false, message: "Online payment is not available yet." };
  if (!/^[0-9a-f-]{36}$/i.test(applicationId)) return { ok: false, message: "This application could not be found." };

  const limit = await rateLimit(`pay:${user.id}`, 20, 60 * 60);
  if (!limit.ok) return { ok: false, message: `Too many attempts. Try again in ${limit.retryInMinutes} minutes.` };

  const [row] = await db
    .select({ app: applications, tender: tenders })
    .from(applications)
    .innerJoin(tenders, eq(tenders.id, applications.tenderId))
    .where(and(eq(applications.id, applicationId), eq(applications.userId, user.id)));
  if (!row) return { ok: false, message: "This application could not be found." };
  if (row.app.status !== "payment_pending") return { ok: false, message: "This application fee has already been paid." };
  if (!isTenderOpen(row.tender)) return { ok: false, message: "This tender has closed, so the fee can no longer be paid." };

  const fee = APPLICATION_FEE;
  const base = { keyId: razorpayKeyId(), amount: fee.total, description: `Application fee: ${row.tender.referenceNo}`, name: user.name, email: user.email, phone: user.phone ?? "" };

  // Reuse an unpaid order for the same amount, so a second click doesn't create another.
  const open = await db.query.payments.findFirst({
    where: and(eq(payments.applicationId, applicationId), eq(payments.status, "created"), eq(payments.amount, fee.total)),
  });
  if (open) return { ok: true, orderId: open.razorpayOrderId, ...base };

  try {
    const order = await createOrder({
      amount: fee.total,
      receipt: row.app.applicationNo,
      notes: { application: row.app.applicationNo, tender: row.tender.referenceNo, user: user.email },
    });
    await db.insert(payments).values({
      userId: user.id,
      applicationId,
      purpose: "tender_application",
      baseAmount: fee.base,
      gstAmount: fee.gst,
      amount: fee.total,
      razorpayOrderId: order.id,
    });
    return { ok: true, orderId: order.id, ...base };
  } catch (err) {
    if (err instanceof RazorpayError) return { ok: false, message: "The payment could not be started. Please try again in a few minutes." };
    throw err;
  }
}

/** Called by the checkout after a successful payment. The signature proves it came from Razorpay. */
export async function confirmApplicationPayment(input: { orderId: string; paymentId: string; signature: string }) {
  const user = await requireUser("/portal/applications");
  const { orderId, paymentId, signature } = input ?? {};
  if (![orderId, paymentId, signature].every((x) => typeof x === "string" && x.length > 0 && x.length < 200)) {
    return { ok: false as const, message: "The payment details were incomplete." };
  }
  const payment = await db.query.payments.findFirst({ where: and(eq(payments.razorpayOrderId, orderId), eq(payments.userId, user.id)) });
  if (!payment) return { ok: false as const, message: "This payment could not be found." };
  if (!verifyPaymentSignature(orderId, paymentId, signature)) {
    console.error("[razorpay] signature mismatch for order", orderId);
    return { ok: false as const, message: "We couldn't confirm this payment. If money was taken, call us and we'll sort it out." };
  }
  await markPaymentPaid(orderId, paymentId);
  revalidatePath("/portal", "layout");
  return { ok: true as const, applicationId: payment.applicationId };
}
