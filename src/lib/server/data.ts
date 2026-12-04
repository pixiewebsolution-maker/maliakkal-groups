import "server-only";
import { and, asc, desc, eq, gt, isNull, lt, or } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { activities, applications, documents, profiles, referees, tenders } from "@/db/schema";
import { getCurrentUser, requireUser } from "./auth";

/* --------------------------------------------------------------- tenders */

/** Open tenders, newest first. Cached and refreshed when an admin changes a tender. */
export async function getOpenTenders() {
  "use cache";
  cacheTag("tenders");
  cacheLife("minutes");
  const rows = await db
    .select()
    .from(tenders)
    .where(and(eq(tenders.status, "open"), gt(tenders.closingDate, new Date())))
    .orderBy(asc(tenders.closingDate));
  return rows.map((t) => ({ ...t, displayStatus: "open" }));
}

/** Recently closed or awarded tenders, for the public archive. */
export async function getPastTenders() {
  "use cache";
  cacheTag("tenders");
  cacheLife("minutes");
  const rows = await db
    .select()
    .from(tenders)
    .where(or(eq(tenders.status, "closed"), eq(tenders.status, "awarded"), and(eq(tenders.status, "open"), lt(tenders.closingDate, new Date()))))
    .orderBy(desc(tenders.closingDate))
    .limit(20);
  return rows.map((t) => ({ ...t, displayStatus: t.status === "open" ? "closed" : t.status }));
}

/** A published tender with its public documents. Drafts are only visible to admins. */
export async function getPublicTender(referenceNo: string) {
  "use cache";
  cacheTag("tenders");
  cacheLife("minutes");
  const tender = await db.query.tenders.findFirst({ where: eq(tenders.referenceNo, referenceNo) });
  if (!tender || tender.status === "draft") return null;
  const docs = await db
    .select({ id: documents.id, label: documents.label, originalName: documents.originalName, size: documents.size, mimeType: documents.mimeType })
    .from(documents)
    .where(eq(documents.tenderId, tender.id))
    .orderBy(asc(documents.createdAt));
  // Worked out here, inside the cache, so pages never read the clock while rendering.
  // Server Actions check the closing time again before accepting an application.
  return { tender, docs, isOpen: isTenderOpen(tender), opensLater: opensLater(tender) };
}

export const isTenderOpen = (t: { status: string; closingDate: Date; openingDate?: Date | null }) =>
  t.status === "open" && t.closingDate.getTime() > Date.now() && (!t.openingDate || t.openingDate.getTime() <= Date.now());

/** Published, but the "Opens" date hasn't come yet. */
export const opensLater = (t: { status: string; openingDate?: Date | null }) =>
  t.status === "open" && !!t.openingDate && t.openingDate.getTime() > Date.now();

/* --------------------------------------------------- the signed-in vendor */

export async function getMyRegistration() {
  const user = await requireUser("/portal/registration");
  const [profile, refs, docs] = await Promise.all([
    db.query.profiles.findFirst({ where: eq(profiles.userId, user.id) }),
    db.select().from(referees).where(eq(referees.userId, user.id)).orderBy(asc(referees.position)),
    db
      .select()
      .from(documents)
      .where(and(eq(documents.userId, user.id), isNull(documents.applicationId)))
      .orderBy(asc(documents.createdAt)),
  ]);
  return { user, profile: profile ?? null, referees: refs, documents: docs };
}

export async function getMyApplications() {
  const user = await requireUser("/portal/applications");
  return db
    .select({
      id: applications.id,
      applicationNo: applications.applicationNo,
      status: applications.status,
      createdAt: applications.createdAt,
      completionDays: applications.completionDays,
      quotedAmount: applications.quotedAmount,
      tenderTitle: tenders.title,
      tenderRef: tenders.referenceNo,
      closingDate: tenders.closingDate,
    })
    .from(applications)
    .innerJoin(tenders, eq(tenders.id, applications.tenderId))
    .where(eq(applications.userId, user.id))
    .orderBy(desc(applications.createdAt));
}

export async function getMyApplication(id: string) {
  const user = await requireUser("/portal/applications");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const app = await db.query.applications.findFirst({
    where: and(eq(applications.id, id), eq(applications.userId, user.id)),
    with: { tender: true, documents: true, payments: { where: (p, { eq }) => eq(p.status, "paid") } },
  });
  return app ?? null;
}

/** Messages and updates the team chose to show the applicant. */
export async function getMyUpdates(limit = 10) {
  const user = await requireUser("/portal");
  return db
    .select()
    .from(activities)
    .where(and(eq(activities.userId, user.id), eq(activities.visibleToApplicant, true)))
    .orderBy(desc(activities.createdAt))
    .limit(limit);
}

/** The vendor's state for one tender: can they apply, and have they already? */
export async function getMyTenderState(tenderId: string) {
  const user = await getCurrentUser();
  if (!user) return { signedIn: false as const };
  const [profile, existing] = await Promise.all([
    db.query.profiles.findFirst({ where: eq(profiles.userId, user.id), columns: { status: true } }),
    db.query.applications.findFirst({
      where: and(eq(applications.tenderId, tenderId), eq(applications.userId, user.id)),
      columns: { id: true, applicationNo: true, status: true },
    }),
  ]);
  return { signedIn: true as const, role: user.role, registration: profile?.status ?? "draft", application: existing ?? null };
}

/** Registrations that may apply for tenders. */
export const canApply = (status: string) => ["submitted", "under_review", "approved"].includes(status);
/** Registrations the vendor may still edit. */
export const canEditRegistration = (status: string) => ["draft", "needs_changes"].includes(status);
