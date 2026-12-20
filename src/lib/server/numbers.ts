import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { counters } from "@/db/schema";

/** Next number in a yearly series, for example MG-REG-2026-00007. Safe under concurrency. */
export async function nextNumber(prefix: "REG" | "BID" | "TND" | "ADV" | "BPL" | "CMP") {
  // The year in India, so numbers made just after midnight on 1 January use the new year.
  const year = Number(new Intl.DateTimeFormat("en-IN", { year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date()));
  const key = `${prefix}-${year}`;
  const [row] = await db
    .insert(counters)
    .values({ key, value: 1 })
    .onConflictDoUpdate({ target: counters.key, set: { value: sql`${counters.value} + 1` } })
    .returning({ value: counters.value });
  return `MG-${prefix}-${year}-${String(row.value).padStart(5, "0")}`;
}
