"use server";

import { and, eq, gt, isNull, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { passwordResets, profiles, users } from "@/db/schema";
import { requireUser, safeNext } from "@/lib/server/auth";
import { sendMail, siteUrl } from "@/lib/server/mail";
import { dummyHash, hashPassword, verifyPassword } from "@/lib/server/password";
import { clearRateLimit, rateLimit } from "@/lib/server/rate-limit";
import { clientInfo, createSession, destroyAllSessions, destroySession, newToken, sha256 } from "@/lib/server/session";
import { formToObject, loginSchema, passwordRule, signUpSchema, zodErrors, type FormState } from "@/lib/validation";
import { site } from "@/lib/site";

const tooMany = (minutes: number): FormState => ({
  message: `Too many attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}, or call ${site.phone}.`,
});

const findByEmail = (email: string) =>
  db.query.users.findFirst({ where: sql`lower(${users.email}) = ${email.toLowerCase()}` });

export async function signUp(_prev: FormState, form: FormData): Promise<FormState> {
  const values = formToObject(form);
  const { ip } = await clientInfo();
  const limit = await rateLimit(`signup:${ip}`, 10, 60 * 60);
  if (!limit.ok) return tooMany(limit.retryInMinutes);

  const parsed = signUpSchema.safeParse(values);
  if (!parsed.success) return { errors: zodErrors(parsed.error), values: { ...values, password: undefined, confirm: undefined } };
  const { name, email, phone, password } = parsed.data;

  if (await findByEmail(email)) {
    return {
      errors: { email: "An account with this email already exists. Log in instead, or reset your password." },
      values: { ...values, password: undefined, confirm: undefined },
    };
  }

  const passwordHash = await hashPassword(password);
  const user = await db.transaction(async (tx) => {
    const [u] = await tx.insert(users).values({ name, email, phone, passwordHash }).returning({ id: users.id });
    await tx.insert(profiles).values({ userId: u.id, contactPerson: name, phone });
    return u;
  });
  await createSession(user.id);

  await sendMail({
    to: email,
    subject: "Your Maliakkal Groups tender portal account",
    text: `Hello ${name},\n\nYour account is ready. Next, complete your vendor registration with your organisation details, two referees and your documents, then submit it for review:\n${siteUrl()}/portal/registration\n\nOnce you submit, our team contacts you within 5 days by telephone, WhatsApp, email or post.`,
  });
  redirect("/portal/registration");
}

export async function logIn(_prev: FormState, form: FormData): Promise<FormState> {
  const values = formToObject(form);
  const next = safeNext(values.next, "");
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return { errors: zodErrors(parsed.error), values: { email: values.email } };
  const { email, password } = parsed.data;

  const { ip } = await clientInfo();
  const [byEmail, byIp] = await Promise.all([rateLimit(`login:${email}`, 8, 15 * 60), rateLimit(`login-ip:${ip}`, 40, 15 * 60)]);
  if (!byEmail.ok || !byIp.ok) return tooMany(Math.max(byEmail.retryInMinutes, byIp.retryInMinutes));

  const user = await findByEmail(email);
  const ok = await verifyPassword(password, user?.passwordHash ?? (await dummyHash()));
  // The same message whether or not the account exists, so nobody can find out who is registered.
  if (!user || !ok) return { message: "You entered an incorrect email or password.", code: "bad_login", values: { email } };
  if (user.disabled) return { message: `This account is disabled. Call ${site.phone} for help.`, values: { email } };

  await clearRateLimit(`login:${email}`);
  await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id));
  await createSession(user.id);
  redirect(next || (user.role === "admin" ? "/admin" : "/portal"));
}

export async function logOut() {
  await destroySession();
  redirect("/");
}

const RESET_MINUTES = 60;

export async function requestPasswordReset(_prev: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { errors: { email: "Enter the email you registered with." }, values: { email } };

  const { ip } = await clientInfo();
  const [a, b] = await Promise.all([rateLimit(`reset:${email}`, 3, 60 * 60), rateLimit(`reset-ip:${ip}`, 10, 60 * 60)]);
  if (!a.ok || !b.ok) return tooMany(Math.max(a.retryInMinutes, b.retryInMinutes));

  const user = await findByEmail(email);
  if (user && !user.disabled) {
    const token = newToken();
    await db.insert(passwordResets).values({
      id: sha256(token),
      userId: user.id,
      expiresAt: new Date(Date.now() + RESET_MINUTES * 60 * 1000),
    });
    await sendMail({
      to: user.email,
      subject: "Reset your Maliakkal Groups password",
      text: `Hello ${user.name},\n\nUse this link within ${RESET_MINUTES} minutes to choose a new password:\n${siteUrl()}/reset-password?token=${token}\n\nIf you didn't ask for this, ignore this email; your password stays the same.`,
    });
  }
  // Same answer either way, so this can't be used to find out who has an account.
  return {
    ok: true,
    message: `If ${email} has an account, we've emailed a link to reset the password. It works for ${RESET_MINUTES} minutes.`,
  };
}

export async function resetPassword(_prev: FormState, form: FormData): Promise<FormState> {
  const token = String(form.get("token") ?? "");
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  const rule = passwordRule.safeParse(password);
  if (!rule.success) return { errors: { password: rule.error.issues[0].message } };
  if (password !== confirm) return { errors: { confirm: "The passwords don't match." } };

  const [row] = await db
    .select()
    .from(passwordResets)
    .where(and(eq(passwordResets.id, sha256(token)), isNull(passwordResets.usedAt), gt(passwordResets.expiresAt, new Date())))
    .limit(1);
  if (!row) return { message: "This reset link has expired or was already used. Ask for a new one." };

  await db.transaction(async (tx) => {
    await tx.update(users).set({ passwordHash: await hashPassword(password) }).where(eq(users.id, row.userId));
    await tx.update(passwordResets).set({ usedAt: new Date() }).where(eq(passwordResets.userId, row.userId));
  });
  await destroyAllSessions(row.userId);
  await createSession(row.userId);
  redirect("/portal");
}

export async function changePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("/portal/account");
  const current = String(form.get("current") ?? "");
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");

  const limit = await rateLimit(`change-pw:${user.id}`, 8, 15 * 60);
  if (!limit.ok) return tooMany(limit.retryInMinutes);

  const row = await db.query.users.findFirst({ where: eq(users.id, user.id) });
  if (!row || !(await verifyPassword(current, row.passwordHash))) return { errors: { current: "Your current password is not right." } };
  const rule = passwordRule.safeParse(password);
  if (!rule.success) return { errors: { password: rule.error.issues[0].message } };
  if (password !== confirm) return { errors: { confirm: "The passwords don't match." } };

  await db.update(users).set({ passwordHash: await hashPassword(password) }).where(eq(users.id, user.id));
  await destroyAllSessions(user.id);
  await createSession(user.id);
  return { ok: true, message: "Password changed. You've been signed out on your other devices." };
}

