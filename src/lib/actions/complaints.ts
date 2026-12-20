"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { advisorRegistrations, applications, bplRegistrations, complaints, profiles, users } from "@/db/schema";
import { sendMail, siteUrl } from "@/lib/server/mail";
import { nextNumber } from "@/lib/server/numbers";
import { rateLimit } from "@/lib/server/rate-limit";
import { clientInfo } from "@/lib/server/session";
import { complaintTopics, type StageKind } from "@/lib/portal";
import { site } from "@/lib/site";
import { complaintSchema, formToObject, phone as phoneSchema, zodErrors, type FormState } from "@/lib/validation";

/* The Complaint Cell, and the Current Stage check. No account is needed for either. */

export async function submitComplaint(_prev: FormState, form: FormData): Promise<FormState> {
  const values = formToObject(form);
  const parsed = complaintSchema.safeParse(values);
  if (!parsed.success) return { message: "Please check the highlighted fields.", errors: zodErrors(parsed.error), values };
  const v = parsed.data;

  const { ip } = await clientInfo();
  const limit = await rateLimit(`complaint:${ip}`, 5, 60 * 60);
  if (!limit.ok) return { message: `Too many complaints from this connection. Try again in ${limit.retryInMinutes} minutes, or call ${site.phone}.`, values };

  const complaintNo = await nextNumber("CMP");
  const [row] = await db
    .insert(complaints)
    .values({ complaintNo, name: v.name, phone: v.phone, email: v.email ?? null, topic: v.topic, referenceNo: v.referenceNo ?? null, message: v.message })
    .returning({ id: complaints.id });

  if (process.env.ADMIN_NOTIFY_EMAIL) {
    await sendMail({
      to: process.env.ADMIN_NOTIFY_EMAIL,
      subject: `New complaint ${complaintNo}: ${complaintTopics[v.topic]}`,
      text: `${v.name} sent a complaint.\n\nAbout: ${complaintTopics[v.topic]}${v.referenceNo ? `\nNumber: ${v.referenceNo}` : ""}\nMobile: ${v.phone}${v.email ? `\nEmail: ${v.email}` : ""}\n\n${v.message}\n\n${siteUrl()}/admin/complaints/${row.id}`,
    });
  }
  if (v.email) {
    await sendMail({
      to: v.email,
      subject: `Complaint received: ${complaintNo}`,
      text: `Hello ${v.name},\n\nWe have your complaint. Your complaint number is ${complaintNo}.\n\nWe will contact you within 48 hours. Check the current stage any time: ${siteUrl()}/track`,
    });
  }
  return { ok: true, message: complaintNo };
}

export type TrackState =
  | {
      message?: string;
      errors?: Record<string, string>;
      values?: Record<string, unknown>;
      found?: { what: string; no: string; kind: StageKind; status: string; since: string; reply: string | null };
    }
  | undefined;

type Found = { what: string; kind: StageKind; status: string; since: Date; phones: (string | null)[]; reply?: string | null };

async function lookUp(no: string): Promise<Found | null> {
  switch (no.split("-")[1]) {
    case "ADV": {
      const [r] = await db.select().from(advisorRegistrations).where(eq(advisorRegistrations.registrationNo, no));
      return r ? { what: "Advisory Board registration", kind: "request", status: r.status, since: r.createdAt, phones: [r.phone] } : null;
    }
    case "BPL": {
      const [r] = await db.select().from(bplRegistrations).where(eq(bplRegistrations.registrationNo, no));
      return r ? { what: "BPL family registration", kind: "request", status: r.status, since: r.createdAt, phones: [r.phone] } : null;
    }
    case "CMP": {
      const [r] = await db.select().from(complaints).where(eq(complaints.complaintNo, no));
      return r ? { what: "Complaint", kind: "complaint", status: r.status, since: r.createdAt, phones: [r.phone], reply: r.reply } : null;
    }
    case "REG": {
      const [r] = await db
        .select({ status: profiles.status, submittedAt: profiles.submittedAt, createdAt: profiles.createdAt, phone: profiles.phone, whatsapp: profiles.whatsapp, account: users.phone })
        .from(profiles)
        .innerJoin(users, eq(users.id, profiles.userId))
        .where(eq(profiles.registrationNo, no));
      return r ? { what: "Tender registration", kind: "registration", status: r.status, since: r.submittedAt ?? r.createdAt, phones: [r.phone, r.whatsapp, r.account] } : null;
    }
    case "BID": {
      const [r] = await db
        .select({ status: applications.status, createdAt: applications.createdAt, phone: profiles.phone, whatsapp: profiles.whatsapp, account: users.phone })
        .from(applications)
        .innerJoin(users, eq(users.id, applications.userId))
        .leftJoin(profiles, eq(profiles.userId, applications.userId))
        .where(eq(applications.applicationNo, no));
      return r ? { what: "Tender application", kind: "application", status: r.status, since: r.createdAt, phones: [r.phone, r.whatsapp, r.account] } : null;
    }
    default:
      return null;
  }
}

/** Finds a tender, registration or complaint by its number. The mobile number must match, and no personal details are shown. */
export async function checkStage(_prev: TrackState, form: FormData): Promise<TrackState> {
  const values = formToObject(form);
  const no = String(values.no ?? "").toUpperCase().replace(/\s/g, "");
  const tel = phoneSchema.safeParse(String(values.phone ?? ""));
  const errors: Record<string, string> = {};
  if (!/^MG-[A-Z]{3}-\d{4}-\d{5,}$/.test(no)) errors.no = "Enter the full number we gave you, for example MG-BPL-2026-00001.";
  if (!tel.success) errors.phone = "Enter the mobile number you gave us.";
  if (!tel.success || errors.no) return { message: "Please check the highlighted fields.", errors, values };

  const { ip } = await clientInfo();
  const limit = await rateLimit(`track:${ip}`, 20, 15 * 60);
  if (!limit.ok) return { message: `Too many checks. Try again in ${limit.retryInMinutes} minutes, or call ${site.phone}.`, values };

  const r = await lookUp(no);
  const last10 = (p: string | null) => (p ?? "").replace(/\D/g, "").slice(-10);
  if (!r || !r.phones.some((p) => last10(p) === last10(tel.data))) {
    return { message: `We couldn't find that number with this mobile number. Check both, or call ${site.phone}.`, values };
  }
  return { values, found: { what: r.what, no, kind: r.kind, status: r.status, since: r.since.toISOString(), reply: r.reply ?? null } };
}
