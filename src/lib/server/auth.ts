import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { readSession } from "./session";

/**
 * The Data Access Layer for who is signed in. Every page, Server Action and
 * Route Handler that touches private data calls one of these, close to the data.
 */
export const getCurrentUser = cache(readSession);

export async function requireUser(next?: string) {
  const user = await getCurrentUser();
  if (!user) redirect(next ? `/login?next=${encodeURIComponent(next)}` : "/login");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser("/admin");
  if (user.role !== "admin") redirect("/portal");
  return user;
}

/** A local path to send people back to after logging in. Never an outside URL. */
export function safeNext(value: unknown, fallback = "/portal") {
  const v = typeof value === "string" ? value : "";
  // Browsers ignore tabs and newlines in URLs and treat "\" like "/", so "/\t/evil.com"
  // would leave the site. Refuse those, then make sure the result stays on this origin.
  if (!v.startsWith("/") || /[\x00-\x1f\x7f\\]/.test(v)) return fallback;
  try {
    const u = new URL(v, "http://local.invalid");
    return u.origin === "http://local.invalid" ? u.pathname + u.search + u.hash : fallback;
  } catch {
    return fallback;
  }
}
