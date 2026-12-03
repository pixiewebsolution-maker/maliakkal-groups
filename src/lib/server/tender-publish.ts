import "server-only";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { after } from "next/server";
import { db } from "@/db";
import { activities, profiles, tenders, users } from "@/db/schema";
import { formatDateTime, productCategories } from "@/lib/portal";
import { sendMail, siteUrl } from "./mail";

/**
 * Marks a tender as published the first time it opens, then (after the response
 * is sent) tells every registered vendor who supplies that category.
 * Returns how many vendors will be told, or null if it was already published.
 */
export async function announceTender(tenderId: string) {
  const [t] = await db
    .update(tenders)
    .set({ publishedAt: new Date() })
    .where(and(eq(tenders.id, tenderId), eq(tenders.status, "open"), isNull(tenders.publishedAt)))
    .returning();
  if (!t) return null;

  const vendors = await db
    .select({ id: users.id, name: users.name, email: users.email })
    .from(users)
    .innerJoin(profiles, eq(profiles.userId, users.id))
    .where(
      and(
        eq(users.role, "applicant"),
        eq(users.disabled, false),
        inArray(profiles.status, ["submitted", "under_review", "approved"]),
        sql`${t.category} = any(${profiles.productCategories})`,
      ),
    );

  if (vendors.length) {
    const message = `New tender ${t.referenceNo}: ${t.title}. Applications close ${formatDateTime(t.closingDate)}.`;
    await db.insert(activities).values(
      vendors.map((v) => ({ userId: v.id, type: "note" as const, message, visibleToApplicant: true })),
    );
    // Emails go out after the admin's page has responded, so publishing stays fast.
    after(async () => {
      for (const v of vendors) {
        await sendMail({
          to: v.email,
          subject: `New tender: ${t.title} (${t.referenceNo})`,
          text: `Hello ${v.name},\n\nA new tender for ${productCategories[t.category].toLowerCase()} is open:\n\n${t.title}\n${t.summary}\n\nApplications close ${formatDateTime(t.closingDate)}.\n\nRead it and apply here:\n${siteUrl()}/tenders/${encodeURIComponent(t.referenceNo)}`,
        });
      }
    });
  }
  return vendors.length;
}
