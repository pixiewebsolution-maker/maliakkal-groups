"use server";

import { and, eq, sql } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { activities, advisorRegistrations, applications, bplRegistrations, complaints, documents, profiles, tenders, users } from "@/db/schema";
import { requireAdmin } from "@/lib/server/auth";
import { sendMail, siteUrl } from "@/lib/server/mail";
import { nextNumber } from "@/lib/server/numbers";
import { storage } from "@/lib/server/storage";
import { UploadError, isFile, saveUpload } from "@/lib/server/uploads";
import { announceTender } from "@/lib/server/tender-publish";
import { ADVISORY_FEE_TEXT, applicationStatuses, complaintStatuses, contactChannels, registrationStatuses, requestStatuses, type ContactChannel } from "@/lib/portal";
import { formToObject, tenderSchema, zodErrors, type FormState } from "@/lib/validation";

const uuidOk = (id: string) => /^[0-9a-f-]{36}$/i.test(id);
const REG_STATUSES = ["submitted", "under_review", "needs_changes", "approved", "rejected"] as const;
const APP_STATUSES = ["submitted", "under_review", "shortlisted", "rejected", "awarded"] as const;
const CHANNELS = Object.keys(contactChannels) as ContactChannel[];

/* ---------------------------------------------------------- registrations */

export async function setRegistrationStatus(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const userId = String(form.get("userId") ?? "");
  const status = String(form.get("status") ?? "") as (typeof REG_STATUSES)[number];
  const note = String(form.get("note") ?? "").trim().slice(0, 3000);
  const notify = form.get("notify") === "on";
  if (!uuidOk(userId) || !REG_STATUSES.includes(status)) return { message: "Choose a status." };
  if ((status === "needs_changes" || status === "rejected") && !note) {
    return { errors: { note: "Tell the applicant what to change, or why it wasn't approved." } };
  }

  const [p] = await db
    .update(profiles)
    .set({ status, reviewNote: note || null, reviewedAt: new Date(), reviewedBy: admin.id })
    .where(eq(profiles.userId, userId))
    .returning({ registrationNo: profiles.registrationNo });
  if (!p) return { message: "Registration not found." };

  const label = registrationStatuses[status].label;
  await db.insert(activities).values({
    userId,
    actorId: admin.id,
    type: "status_change",
    message: `Registration status: ${label}.${note ? `\n${note}` : ""}`,
    visibleToApplicant: true,
  });

  if (notify) {
    const user = await db.query.users.findFirst({ where: eq(users.id, userId) });
    if (user) {
      const sent = await sendMail({
        to: user.email,
        subject: `Your registration ${p.registrationNo ?? ""}: ${label}`.trim(),
        text: `Hello ${user.name},\n\n${registrationStatuses[status].text}${note ? `\n\n${note}` : ""}\n\n${siteUrl()}/portal`,
      });
      if (sent) await logEmail(userId, admin.id, `Emailed: registration ${label.toLowerCase()}.`);
    }
  }
  revalidatePath(`/admin/registrations/${userId}`);
  return { ok: true, message: `Status set to ${label}.${notify ? " The applicant has been emailed." : ""}` };
}

async function logEmail(userId: string, actorId: string, message: string, applicationId?: string) {
  await db.insert(activities).values({ userId, actorId, applicationId: applicationId ?? null, type: "email", channel: "email", message });
  await db
    .update(profiles)
    .set({ firstContactedAt: sql`coalesce(${profiles.firstContactedAt}, now())` })
    .where(eq(profiles.userId, userId));
}

/** Records a call, WhatsApp message, email or letter, so the 5-day reply promise can be tracked. */
export async function logContact(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const userId = String(form.get("userId") ?? "");
  const applicationId = String(form.get("applicationId") ?? "");
  const channel = String(form.get("channel") ?? "") as ContactChannel;
  const message = String(form.get("message") ?? "").trim().slice(0, 3000);
  const share = form.get("share") === "on";
  if (!uuidOk(userId)) return { message: "Applicant not found." };
  if (!CHANNELS.includes(channel)) return { errors: { channel: "Choose how you contacted them." } };
  if (!message) return { errors: { message: "Write what was said or sent." } };

  await db.insert(activities).values({
    userId,
    applicationId: uuidOk(applicationId) ? applicationId : null,
    actorId: admin.id,
    type: "contact",
    channel,
    message,
    visibleToApplicant: share,
  });
  await db
    .update(profiles)
    .set({ firstContactedAt: sql`coalesce(${profiles.firstContactedAt}, now())` })
    .where(eq(profiles.userId, userId));
  revalidatePath(`/admin/registrations/${userId}`);
  if (uuidOk(applicationId)) revalidatePath(`/admin/applications/${applicationId}`);
  return { ok: true, message: `${contactChannels[channel]} contact recorded.` };
}

export async function addNote(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const userId = String(form.get("userId") ?? "");
  const message = String(form.get("message") ?? "").trim().slice(0, 3000);
  if (!uuidOk(userId)) return { message: "Applicant not found." };
  if (!message) return { errors: { message: "Write the note." } };
  await db.insert(activities).values({ userId, actorId: admin.id, type: "note", message });
  revalidatePath(`/admin/registrations/${userId}`);
  return { ok: true, message: "Note added. Only admins can see it." };
}

export async function setAccountAccess(form: FormData) {
  const admin = await requireAdmin();
  const userId = String(form.get("userId") ?? "");
  const action = String(form.get("access") ?? "");
  if (!uuidOk(userId) || userId === admin.id) return;
  if (action === "disable" || action === "enable") {
    await db.update(users).set({ disabled: action === "disable" }).where(eq(users.id, userId));
  } else if (action === "make-admin" || action === "make-vendor") {
    await db.update(users).set({ role: action === "make-admin" ? "admin" : "applicant" }).where(eq(users.id, userId));
  }
  await db.insert(activities).values({ userId, actorId: admin.id, type: "note", message: `Account: ${action.replace("-", " ")}.` });
  revalidatePath(`/admin/registrations/${userId}`);
}

/* ---------------------------------------------------------------- tenders */

const toDate = (v?: string) => (v ? new Date(v.length === 16 ? `${v}:00+05:30` : v) : null);

export async function saveTender(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = String(form.get("id") ?? "");
  const intent = String(form.get("intent") ?? "save");
  const values = formToObject(form);
  // "Publish now" and "Save as draft" set the status; "Save changes" keeps the chosen one.
  if (intent === "publish") values.status = "open";
  if (intent === "draft") values.status = "draft";
  const parsed = tenderSchema.safeParse(values);
  if (!parsed.success) return { errors: zodErrors(parsed.error), values, message: "Some fields need fixing." };
  const v = parsed.data;
  if (v.status === "open" && toDate(v.closingDate)!.getTime() <= Date.now()) {
    return {
      errors: { closingDate: "To publish, the closing date must be in the future." },
      values,
      message: "Choose a closing date in the future to publish this tender.",
    };
  }

  const data = {
    title: v.title,
    category: v.category,
    summary: v.summary,
    description: v.description,
    location: v.location ?? null,
    quantity: v.quantity ?? null,
    estimatedValue: v.estimatedValue?.toFixed(2) ?? null,
    emdAmount: v.emdAmount?.toFixed(2) ?? null,
    bgPercent: v.bgPercent?.toFixed(2) ?? null,
    paymentTerms: v.paymentTerms || "Purchase order with 100% inland letter of credit (LC)",
    completionDays: v.completionDays ?? null,
    eligibility: v.eligibility ?? null,
    openingDate: toDate(v.openingDate),
    closingDate: toDate(v.closingDate)!,
    status: v.status,
  };

  let tenderId = id;
  try {
    if (uuidOk(id)) {
      const [row] = await db
        .update(tenders)
        .set({ ...data, ...(v.referenceNo ? { referenceNo: v.referenceNo } : {}) })
        .where(eq(tenders.id, id))
        .returning({ id: tenders.id });
      if (!row) return { message: "Tender not found." };
    } else {
      const [row] = await db
        .insert(tenders)
        .values({ ...data, referenceNo: v.referenceNo || (await nextNumber("TND")), createdBy: admin.id })
        .returning({ id: tenders.id });
      tenderId = row.id;
    }
  } catch (err) {
    if (String((err as { cause?: { code?: string } })?.cause?.code ?? (err as { code?: string }).code) === "23505") {
      return { errors: { referenceNo: "Another tender already uses this reference number." }, values };
    }
    throw err;
  }

  const files = form.getAll("files").filter(isFile).slice(0, 6);
  try {
    for (const f of files) await saveUpload(f, { kind: "tender_document", tenderId, uploadedBy: admin.id, label: f.name.replace(/\.[^.]+$/, "") });
  } catch (err) {
    if (err instanceof UploadError) return { errors: { files: err.message }, values };
    throw err;
  }

  const told = v.status === "open" ? await announceTender(tenderId) : null;
  updateTag("tenders");
  revalidatePath("/admin/tenders");
  revalidatePath(`/admin/tenders/${tenderId}`);
  if (!uuidOk(id)) redirect(`/admin/tenders/${tenderId}?${v.status === "open" ? `published=${told ?? 0}` : "created=1"}`);
  return {
    ok: true,
    message:
      told === 0
        ? "Tender published. Vendors can apply now. No registered vendors supply this category yet, so no one was emailed."
        : told !== null
        ? `Tender published. Vendors can apply now, and ${told === 1 ? "1 registered vendor who supplies" : `${told} registered vendors who supply`} this category ${told === 1 ? "is" : "are"} being told.`
        : "Tender saved.",
    values,
  };
}

/** Quick actions on a tender: publish (open), close applications, or take it back to draft. */
export async function setTenderStatus(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  const to = String(form.get("to") ?? "");
  if (!uuidOk(id) || !["open", "closed", "draft"].includes(to)) return;
  const t = await db.query.tenders.findFirst({ where: eq(tenders.id, id), columns: { closingDate: true, referenceNo: true } });
  if (!t) return;
  if (to === "open" && t.closingDate.getTime() <= Date.now()) redirect(`/admin/tenders/${id}?error=closing`);

  await db.update(tenders).set({ status: to as "open" | "closed" | "draft" }).where(eq(tenders.id, id));
  const told = to === "open" ? await announceTender(id) : null;
  updateTag("tenders");
  revalidatePath("/admin/tenders");
  revalidatePath(`/admin/tenders/${id}`);
  redirect(`/admin/tenders/${id}?${to === "open" ? `published=${told ?? "again"}` : to === "closed" ? "closed=1" : "drafted=1"}`);
}

export async function deleteTenderDocument(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  if (!uuidOk(id)) return;
  const [doc] = await db
    .delete(documents)
    .where(and(eq(documents.id, id), sql`${documents.tenderId} is not null`))
    .returning({ key: documents.storageKey, tenderId: documents.tenderId });
  if (doc) {
    await storage().remove(doc.key).catch(() => {});
    updateTag("tenders");
    revalidatePath(`/admin/tenders/${doc.tenderId}`);
  }
}

/* ----------------------------------------------------------- applications */

export async function setApplicationStatus(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = String(form.get("id") ?? "");
  const status = String(form.get("status") ?? "") as (typeof APP_STATUSES)[number];
  const note = String(form.get("note") ?? "").trim().slice(0, 3000);
  const notify = form.get("notify") === "on";
  if (!uuidOk(id) || !APP_STATUSES.includes(status)) return { message: "Choose a status." };

  const [app] = await db
    .update(applications)
    .set({ status, reviewNote: note || null, reviewedAt: new Date(), reviewedBy: admin.id })
    .where(eq(applications.id, id))
    .returning();
  if (!app) return { message: "Application not found." };
  const tender = await db.query.tenders.findFirst({ where: eq(tenders.id, app.tenderId), columns: { referenceNo: true, title: true } });
  const label = applicationStatuses[status].label;

  await db.insert(activities).values({
    userId: app.userId,
    applicationId: app.id,
    actorId: admin.id,
    type: "status_change",
    message: `Application ${app.applicationNo} for ${tender?.referenceNo}: ${label}.${note ? `\n${note}` : ""}`,
    visibleToApplicant: true,
  });

  if (notify) {
    const user = await db.query.users.findFirst({ where: eq(users.id, app.userId) });
    if (user) {
      const sent = await sendMail({
        to: user.email,
        subject: `Application ${app.applicationNo}: ${label}`,
        text: `Hello ${user.name},\n\nYour application ${app.applicationNo} for tender ${tender?.referenceNo}, ${tender?.title}, is now: ${label}.${note ? `\n\n${note}` : ""}\n\n${siteUrl()}/portal/applications/${app.id}`,
      });
      if (sent) await logEmail(app.userId, admin.id, `Emailed: application ${app.applicationNo} ${label.toLowerCase()}.`, app.id);
    }
  }
  revalidatePath(`/admin/applications/${id}`);
  return { ok: true, message: `Status set to ${label}.${notify ? " The applicant has been emailed." : ""}` };
}


/* -------------------------------------------- Advisory Board and BPL families */

const REQUEST_STATUSES = ["submitted", "under_review", "approved", "rejected"] as const;

/** Sets the status of an Advisory Board or BPL family registration, with an internal note. */
export async function setRequestStatus(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const kind = String(form.get("kind") ?? "");
  const id = String(form.get("id") ?? "");
  const status = String(form.get("status") ?? "") as (typeof REQUEST_STATUSES)[number];
  const note = String(form.get("note") ?? "").trim().slice(0, 3000);
  const notify = form.get("notify") === "on";
  if ((kind !== "advisor" && kind !== "bpl") || !uuidOk(id) || !REQUEST_STATUSES.includes(status)) return { message: "Choose a status." };

  const set = { status, adminNote: note || null, reviewedAt: new Date(), reviewedBy: admin.id };
  const [row] =
    kind === "advisor"
      ? await db
          .update(advisorRegistrations)
          .set(set)
          .where(eq(advisorRegistrations.id, id))
          .returning({ no: advisorRegistrations.registrationNo, name: advisorRegistrations.name, email: advisorRegistrations.email })
      : await db
          .update(bplRegistrations)
          .set(set)
          .where(eq(bplRegistrations.id, id))
          .returning({ no: bplRegistrations.registrationNo, name: bplRegistrations.headName, email: bplRegistrations.email });
  if (!row) return { message: "Registration not found." };

  const label = requestStatuses[status].label;
  let emailed = false;
  if (notify && row.email && (status === "approved" || status === "rejected")) {
    const what = kind === "advisor" ? "Advisory Board registration" : "BPL family registration";
    const next =
      status === "rejected"
        ? `We're sorry, your ${what} ${row.no} was not approved. Call us if you'd like to know more.`
        : kind === "advisor"
          ? `Your ${what} ${row.no} is approved. Our team will contact you about paying the non-refundable registration fee of ${ADVISORY_FEE_TEXT} and your role on the board.`
          : `Your ${what} ${row.no} is approved. Your family can now buy the full Food (Ready to Eat & Drink) package for ₹24 (Except Transport and Taxes). Quote your registration number when you order.`;
    emailed = await sendMail({ to: row.email, subject: `Your ${what} ${row.no}: ${label}`, text: `Hello ${row.name},

${next}` });
  }
  revalidatePath(kind === "advisor" ? `/admin/advisory/${id}` : `/admin/bpl/${id}`);
  return { ok: true, message: `Status set to ${label}.${emailed ? " They have been emailed." : ""}` };
}

/* ---------------------------------------------------------- complaint cell */

const COMPLAINT_STATUSES = ["received", "in_progress", "resolved"] as const;

/** Sets the stage of a complaint, with a reply the person can see and a note they can't. */
export async function setComplaintStatus(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = String(form.get("id") ?? "");
  const status = String(form.get("status") ?? "") as (typeof COMPLAINT_STATUSES)[number];
  const reply = String(form.get("reply") ?? "").trim().slice(0, 3000);
  const note = String(form.get("note") ?? "").trim().slice(0, 3000);
  if (!uuidOk(id) || !COMPLAINT_STATUSES.includes(status)) return { message: "Choose a stage." };

  const [row] = await db
    .update(complaints)
    .set({ status, reply: reply || null, adminNote: note || null, reviewedAt: new Date(), reviewedBy: admin.id })
    .where(eq(complaints.id, id))
    .returning({ no: complaints.complaintNo, name: complaints.name, email: complaints.email });
  if (!row) return { message: "Complaint not found." };

  const label = complaintStatuses[status].label;
  if (form.get("notify") === "on" && row.email) {
    await sendMail({
      to: row.email,
      subject: `Your complaint ${row.no}: ${label}`,
      text: `Hello ${row.name},\n\nYour complaint ${row.no} is now: ${label}.${reply ? `\n\n${reply}` : ""}\n\nCheck the current stage: ${siteUrl()}/track`,
    });
  }
  revalidatePath(`/admin/complaints/${id}`);
  return { ok: true, message: `Stage set to ${label}.` };
}
