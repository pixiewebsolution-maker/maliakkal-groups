import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { and, eq, lt, sql } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { db } from "@/db";
import { sessions, users } from "@/db/schema";

export const SESSION_COOKIE = "mg_session";
const SESSION_DAYS = 30;
/** Sessions used within this many days of expiry are extended. */
const RENEW_DAYS = 15;

const day = 24 * 60 * 60 * 1000;

export const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");

const secureCookies = () => process.env.NODE_ENV === "production" && !process.env.SITE_URL?.startsWith("http://");

async function setCookie(token: string, expires: Date) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: secureCookies(),
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function clientInfo() {
  const h = await headers();
  return {
    ip: (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "").trim() || "unknown",
    userAgent: h.get("user-agent")?.slice(0, 300) ?? null,
  };
}

/** Starts a session and sets the cookie. Only call from a Server Action or Route Handler. */
export async function createSession(userId: string) {
  const token = newToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * day);
  const { ip, userAgent } = await clientInfo();
  await db.insert(sessions).values({ id: sha256(token), userId, expiresAt, ip, userAgent });
  await setCookie(token, expiresAt);
}

/** Reads the session cookie and returns the signed-in user, or null. */
export async function readSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  const [row] = await db
    .select({
      sessionId: sessions.id,
      id: users.id,
      name: users.name,
      email: users.email,
      phone: users.phone,
      role: users.role,
      disabled: users.disabled,
      renew: sql<boolean>`${sessions.expiresAt} < now() + make_interval(days => ${RENEW_DAYS})`,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.id, sha256(token)), sql`${sessions.expiresAt} > now()`))
    .limit(1);
  if (!row || row.disabled) return null;

  // Sliding expiry: extend the session when it is in its second half.
  if (row.renew) {
    await db
      .update(sessions)
      .set({ expiresAt: sql`now() + make_interval(days => ${SESSION_DAYS})` })
      .where(eq(sessions.id, row.sessionId));
  }
  return { id: row.id, name: row.name, email: row.email, phone: row.phone, role: row.role };
}

export type SessionUser = NonNullable<Awaited<ReturnType<typeof readSession>>>;

/** Ends the current session. Only call from a Server Action or Route Handler. */
export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.delete(sessions).where(eq(sessions.id, sha256(token)));
  jar.delete(SESSION_COOKIE);
}

/** Signs the user out everywhere, for example after a password reset. */
export async function destroyAllSessions(userId: string) {
  await db.delete(sessions).where(eq(sessions.userId, userId));
}

export async function purgeExpiredSessions() {
  await db.delete(sessions).where(lt(sessions.expiresAt, new Date()));
}
