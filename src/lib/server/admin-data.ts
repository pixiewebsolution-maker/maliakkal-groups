import "server-only";
import { and, asc, count, desc, eq, ilike, inArray, isNull, lt, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { activities, advisorRegistrations, applications, bplRegistrations, complaints, documents, profiles, referees, tenders, users } from "@/db/schema";
import { REPLY_DAYS } from "@/lib/portal";
import { requireAdmin } from "./auth";

const uuidOk = (id: string) => /^[0-9a-f-]{36}$/i.test(id);
/** Submitted before this, with no contact yet, means our 5-day promise is broken. */
const replyDue = sql`now() - make_interval(days => ${REPLY_DAYS})`;

export async function getOverview() {
  await requireAdmin();
  const [byStatus, overdue, openTenders, newApps, newAdvisors, newBpl, newComplaints, recent] = await Promise.all([
    db.select({ status: profiles.status, n: count() }).from(profiles).groupBy(profiles.status),
    db.$count(profiles, and(inArray(profiles.status, ["submitted", "under_review"]), isNull(profiles.firstContactedAt), lt(profiles.submittedAt, replyDue))),
    db.$count(tenders, eq(tenders.status, "open")),
    db.$count(applications, eq(applications.status, "submitted")),
    db.$count(advisorRegistrations, eq(advisorRegistrations.status, "submitted")),
    db.$count(bplRegistrations, eq(bplRegistrations.status, "submitted")),
    db.$count(complaints, eq(complaints.status, "received")),
    db
      .select({ userId: profiles.userId, name: users.name, org: profiles.organisationName, status: profiles.status, submittedAt: profiles.submittedAt, registrationNo: profiles.registrationNo })
      .from(profiles)
      .innerJoin(users, eq(users.id, profiles.userId))
      .where(inArray(profiles.status, ["submitted", "under_review"]))
      .orderBy(asc(profiles.submittedAt))
      .limit(8),
  ]);
  const counts = Object.fromEntries(byStatus.map((r) => [r.status, r.n])) as Record<string, number>;
  return { counts, overdue, openTenders, newApps, newAdvisors, newBpl, newComplaints, recent };
}

export type RegistrationFilters = { q?: string; status?: string; type?: string; category?: string; overdue?: string };

export async function listRegistrations(f: RegistrationFilters) {
  await requireAdmin();
  const where: SQL[] = [eq(users.role, "applicant")];
  if (f.status) where.push(sql`${profiles.status} = ${f.status}`);
  if (f.type) where.push(sql`${profiles.applicantType} = ${f.type}`);
  if (f.category) where.push(sql`${f.category} = any(${profiles.productCategories})`);
  if (f.overdue) where.push(and(inArray(profiles.status, ["submitted", "under_review"]), isNull(profiles.firstContactedAt), lt(profiles.submittedAt, replyDue))!);
  if (f.q) {
    const q = `%${f.q.replace(/[%_]/g, "")}%`;
    where.push(
      or(
        ilike(users.name, q),
        ilike(users.email, q),
        ilike(users.phone, q),
        ilike(profiles.organisationName, q),
        ilike(profiles.teamName, q),
        ilike(profiles.registrationNo, q),
        ilike(profiles.gstNumber, q),
        ilike(profiles.district, q),
        ilike(profiles.panchayat, q),
      )!,
    );
  }
  return db
    .select({
      userId: users.id,
      name: users.name,
      email: users.email,
      phone: users.phone,
      createdAt: users.createdAt,
      registrationNo: profiles.registrationNo,
      status: profiles.status,
      applicantType: profiles.applicantType,
      organisationName: profiles.organisationName,
      teamName: profiles.teamName,
      district: profiles.district,
      panchayat: profiles.panchayat,
      state: profiles.state,
      productCategories: profiles.productCategories,
      experience: profiles.experience,
      gstNumber: profiles.gstNumber,
      submittedAt: profiles.submittedAt,
      firstContactedAt: profiles.firstContactedAt,
      replyOverdue: sql<boolean>`(${profiles.status} in ('submitted', 'under_review') and ${profiles.firstContactedAt} is null and ${profiles.submittedAt} < ${replyDue})`,
    })
    .from(users)
    .innerJoin(profiles, eq(profiles.userId, users.id))
    .where(and(...where))
    .orderBy(sql`${profiles.submittedAt} desc nulls last`, desc(users.createdAt))
    .limit(500);
}

export async function getRegistrationDetail(userId: string) {
  await requireAdmin();
  if (!uuidOk(userId)) return null;
  const user = await db.query.users.findFirst({ where: eq(users.id, userId) });
  if (!user) return null;
  const [profile, refs, docs, apps, log] = await Promise.all([
    db.query.profiles.findFirst({ where: eq(profiles.userId, userId) }),
    db.select().from(referees).where(eq(referees.userId, userId)).orderBy(asc(referees.position)),
    db.select().from(documents).where(and(eq(documents.userId, userId), isNull(documents.applicationId))).orderBy(asc(documents.createdAt)),
    db
      .select({ id: applications.id, applicationNo: applications.applicationNo, status: applications.status, createdAt: applications.createdAt, tenderTitle: tenders.title, tenderRef: tenders.referenceNo })
      .from(applications)
      .innerJoin(tenders, eq(tenders.id, applications.tenderId))
      .where(eq(applications.userId, userId))
      .orderBy(desc(applications.createdAt)),
    db
      .select({ a: activities, actor: users.name })
      .from(activities)
      .leftJoin(users, eq(users.id, activities.actorId))
      .where(eq(activities.userId, userId))
      .orderBy(desc(activities.createdAt))
      .limit(100),
  ]);
  return { user, profile: profile ?? null, referees: refs, documents: docs, applications: apps, log };
}

export async function listTenders() {
  await requireAdmin();
  const apps = db
    .select({ tenderId: applications.tenderId, n: count().as("n") })
    .from(applications)
    .groupBy(applications.tenderId)
    .as("apps");
  return db
    .select({ t: tenders, applications: sql<number>`coalesce(${apps.n}, 0)`.mapWith(Number) })
    .from(tenders)
    .leftJoin(apps, eq(apps.tenderId, tenders.id))
    .orderBy(desc(tenders.createdAt));
}

export async function getTenderForAdmin(id: string) {
  await requireAdmin();
  if (!uuidOk(id)) return null;
  const tender = await db.query.tenders.findFirst({ where: eq(tenders.id, id) });
  if (!tender) return null;
  const [docs, apps] = await Promise.all([
    db.select().from(documents).where(eq(documents.tenderId, id)).orderBy(asc(documents.createdAt)),
    listApplications({ tenderId: id }),
  ]);
  return { tender, docs, apps };
}

export async function listApplications(f: { tenderId?: string; status?: string; q?: string }) {
  await requireAdmin();
  const where: SQL[] = [];
  if (f.tenderId && uuidOk(f.tenderId)) where.push(eq(applications.tenderId, f.tenderId));
  if (f.status) where.push(sql`${applications.status} = ${f.status}`);
  if (f.q) {
    const q = `%${f.q.replace(/[%_]/g, "")}%`;
    where.push(or(ilike(applications.applicationNo, q), ilike(users.name, q), ilike(profiles.organisationName, q), ilike(tenders.referenceNo, q))!);
  }
  return db
    .select({
      id: applications.id,
      applicationNo: applications.applicationNo,
      status: applications.status,
      createdAt: applications.createdAt,
      quotedAmount: applications.quotedAmount,
      completionDays: applications.completionDays,
      securityMode: applications.securityMode,
      securityAmount: applications.securityAmount,
      userId: users.id,
      name: users.name,
      organisationName: profiles.organisationName,
      registrationStatus: profiles.status,
      tenderId: tenders.id,
      tenderRef: tenders.referenceNo,
      tenderTitle: tenders.title,
    })
    .from(applications)
    .innerJoin(users, eq(users.id, applications.userId))
    .innerJoin(tenders, eq(tenders.id, applications.tenderId))
    .leftJoin(profiles, eq(profiles.userId, applications.userId))
    .where(where.length ? and(...where) : undefined)
    .orderBy(desc(applications.createdAt))
    .limit(500);
}

export async function getApplicationForAdmin(id: string) {
  await requireAdmin();
  if (!uuidOk(id)) return null;
  const app = await db.query.applications.findFirst({
    where: eq(applications.id, id),
    with: {
      tender: true,
      user: { columns: { id: true, name: true, email: true, phone: true } },
      documents: true,
      payments: { where: (p, { eq }) => eq(p.status, "paid") },
    },
  });
  if (!app) return null;
  const [profile, log] = await Promise.all([
    db.query.profiles.findFirst({ where: eq(profiles.userId, app.userId) }),
    db
      .select({ a: activities, actor: users.name })
      .from(activities)
      .leftJoin(users, eq(users.id, activities.actorId))
      .where(eq(activities.applicationId, id))
      .orderBy(desc(activities.createdAt)),
  ]);
  return { app, profile: profile ?? null, log };
}

export async function listAdmins() {
  await requireAdmin();
  return db.select({ id: users.id, name: users.name, email: users.email, lastLoginAt: users.lastLoginAt }).from(users).where(eq(users.role, "admin")).orderBy(asc(users.name));
}

/* -------------------------------------------- Advisory Board and BPL families */

export type RequestFilters = { q?: string; status?: string; category?: string };
const like = (q: string) => `%${q.replace(/[%_]/g, "")}%`;

export async function listAdvisors(f: RequestFilters) {
  await requireAdmin();
  const t = advisorRegistrations;
  const where: SQL[] = [];
  if (f.status) where.push(sql`${t.status} = ${f.status}`);
  if (f.category) where.push(sql`${t.category} = ${f.category}`);
  if (f.q) {
    const q = like(f.q);
    where.push(or(ilike(t.name, q), ilike(t.phone, q), ilike(t.email, q), ilike(t.registrationNo, q), ilike(t.qualification, q), ilike(t.categoryOther, q))!);
  }
  return db.select().from(t).where(where.length ? and(...where) : undefined).orderBy(desc(t.createdAt)).limit(500);
}

export async function getAdvisor(id: string) {
  await requireAdmin();
  if (!uuidOk(id)) return null;
  const row = await db.query.advisorRegistrations.findFirst({
    where: eq(advisorRegistrations.id, id),
    with: { documents: { orderBy: asc(documents.createdAt) } },
  });
  if (!row) return null;
  const reviewer = row.reviewedBy ? await db.query.users.findFirst({ where: eq(users.id, row.reviewedBy), columns: { name: true } }) : null;
  return { ...row, reviewerName: reviewer?.name ?? null };
}

export async function listBpl(f: RequestFilters) {
  await requireAdmin();
  const t = bplRegistrations;
  const where: SQL[] = [];
  if (f.status) where.push(sql`${t.status} = ${f.status}`);
  if (f.category) where.push(sql`${t.proofType} = ${f.category}`);
  if (f.q) {
    const q = like(f.q);
    where.push(
      or(ilike(t.headName, q), ilike(t.phone, q), ilike(t.registrationNo, q), ilike(t.proofNumber, q), ilike(t.district, q), ilike(t.pincode, q), ilike(t.churchName, q))!,
    );
  }
  return db.select().from(t).where(where.length ? and(...where) : undefined).orderBy(desc(t.createdAt)).limit(500);
}

export async function getBpl(id: string) {
  await requireAdmin();
  if (!uuidOk(id)) return null;
  const row = await db.query.bplRegistrations.findFirst({
    where: eq(bplRegistrations.id, id),
    with: { documents: { orderBy: asc(documents.createdAt) } },
  });
  if (!row) return null;
  const reviewer = row.reviewedBy ? await db.query.users.findFirst({ where: eq(users.id, row.reviewedBy), columns: { name: true } }) : null;
  return { ...row, reviewerName: reviewer?.name ?? null };
}

/* ---------------------------------------------------------- complaint cell */

export async function listComplaints(f: RequestFilters) {
  await requireAdmin();
  const t = complaints;
  const where: SQL[] = [];
  if (f.status) where.push(sql`${t.status}::text = ${f.status}`);
  if (f.category) where.push(sql`${t.topic}::text = ${f.category}`);
  if (f.q) {
    const q = like(f.q);
    where.push(or(ilike(t.name, q), ilike(t.phone, q), ilike(t.email, q), ilike(t.complaintNo, q), ilike(t.referenceNo, q), ilike(t.message, q))!);
  }
  return db.select().from(t).where(where.length ? and(...where) : undefined).orderBy(desc(t.createdAt)).limit(500);
}

export async function getComplaint(id: string) {
  await requireAdmin();
  if (!uuidOk(id)) return null;
  const [row] = await db.select().from(complaints).where(eq(complaints.id, id));
  if (!row) return null;
  const reviewer = row.reviewedBy ? await db.query.users.findFirst({ where: eq(users.id, row.reviewedBy), columns: { name: true } }) : null;
  return { ...row, reviewerName: reviewer?.name ?? null };
}
