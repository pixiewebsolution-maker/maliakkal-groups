import "server-only";
import path from "node:path";
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { drizzle } from "drizzle-orm/node-postgres";
import { db, pool } from "@/db";
import { users } from "@/db/schema";
import { hashPassword } from "./password";
import { purgeExpiredSessions } from "./session";

export async function startup() {
  if (process.env.RUN_MIGRATIONS !== "false") {
    // An advisory lock stops two servers from migrating at the same time. Lock, migrate and
    // unlock all happen on one connection, because the lock belongs to that connection.
    const client = await pool.connect();
    try {
      await client.query("select pg_advisory_lock(728131)");
      await migrate(drizzle({ client }), { migrationsFolder: path.join(process.cwd(), "drizzle") });
      console.info("[startup] Database migrations are up to date.");
    } finally {
      await client.query("select pg_advisory_unlock(728131)").catch(() => {});
      client.release();
    }
  }

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const [existing] = await db.select({ id: users.id }).from(users).where(sql`lower(${users.email}) = ${email}`).limit(1);
    if (!existing) {
      await db.insert(users).values({
        email,
        name: process.env.ADMIN_NAME || "Maliakkal Admin",
        phone: "+917373831831",
        passwordHash: await hashPassword(password),
        role: "admin",
      });
      console.info(`[startup] Created admin account ${email}.`);
    }
  }

  await purgeExpiredSessions().catch(() => {});
  await db.execute(sql`delete from rate_limits where reset_at < now()`).catch(() => {});
}
