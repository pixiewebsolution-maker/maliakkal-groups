import "server-only";
import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { activities, applications, payments, tenders, users } from "@/db/schema";
import { REPLY_DAYS, formatPaise, formatRupees } from "@/lib/portal";
import { sendMail, siteUrl } from "./mail";

/**
 * Sends an application to the team: logs it, and emails the vendor and the admin.
 * Runs once per application, when it is submitted (straight away, or after the fee is paid).
 */
export async function announceApplication(applicationId: string, paid?: { amount: number; paymentId: string }) {
  const [row] = await db
    .select({ app: applications, tender: tenders, user: { id: users.id, name: users.name, email: users.email } })
    .from(applications)
    .innerJoin(tenders, eq(tenders.id, applications.tenderId))
    .innerJoin(users, eq(users.id, applications.userId))
    .where(eq(applications.id, applicationId));
  if (!row) return;
  const { app, tender, user } = row;
  const fee = paid ? `\nApplication fee paid: ${formatPaise(paid.amount)} (payment ${paid.paymentId}).` : "";

  await db.insert(activities).values({
    userId: user.id,
    applicationId: app.id,
    actorId: user.id,
    type: "status_change",
    message: `Applied for tender ${tender.referenceNo} (application ${app.applicationNo}).${paid ? ` Fee of ${formatPaise(paid.amount)} paid, payment ${paid.paymentId}.` : ""}`,
    visibleToApplicant: true,
  });
  await sendMail({
    to: user.email,
    subject: `Application received: ${app.applicationNo} for ${tender.referenceNo}`,
    text: `Hello ${user.name},\n\nWe've received your application ${app.applicationNo} for tender ${tender.referenceNo}, ${tender.title}.\n\nTime to finish: ${app.completionDays} days. ${app.securityMode === "bg" ? "Bank guarantee" : "EMD"}${app.securityAmount ? ` of ${formatRupees(app.securityAmount)}` : ""}.\nPayment terms: purchase order with 100% inland LC.${fee}\n\nOur team will contact you within ${REPLY_DAYS} days.\n${siteUrl()}/portal/applications/${app.id}`,
  });
  if (process.env.ADMIN_NOTIFY_EMAIL) {
    await sendMail({
      to: process.env.ADMIN_NOTIFY_EMAIL,
      subject: `New application ${app.applicationNo} for ${tender.referenceNo}`,
      text: `${user.name} applied for ${tender.referenceNo}, ${tender.title}.${fee}\n${siteUrl()}/admin/applications/${app.id}`,
    });
  }
}

/**
 * Records a successful payment and sends the application to the team.
 * Safe to call twice (from the checkout and from the webhook): only the first call acts.
 */
export async function markPaymentPaid(orderId: string, paymentId: string) {
  const [payment] = await db
    .update(payments)
    .set({ status: "paid", razorpayPaymentId: paymentId, paidAt: new Date() })
    .where(and(eq(payments.razorpayOrderId, orderId), ne(payments.status, "paid")))
    .returning();
  if (!payment?.applicationId) return null;

  const [app] = await db
    .update(applications)
    .set({ status: "submitted" })
    .where(and(eq(applications.id, payment.applicationId), eq(applications.status, "payment_pending")))
    .returning({ id: applications.id });
  if (app) await announceApplication(app.id, { amount: payment.amount, paymentId });
  return payment.applicationId;
}
