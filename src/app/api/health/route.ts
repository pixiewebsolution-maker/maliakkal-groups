import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/db";

/** For Docker and DigitalOcean health checks: the server is up and can reach the database. */
export async function GET() {
  await connection(); // always answer live, never from the build
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
