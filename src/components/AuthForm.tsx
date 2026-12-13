"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { logIn, requestPasswordReset, resetPassword, signUp } from "@/lib/actions/auth";
import { FieldError, FormMessage, PasswordField, SubmitButton, TextField } from "@/components/forms";

const link = "font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4";
const v = (values: Record<string, unknown> | undefined, k: string) => (values?.[k] as string | undefined) ?? undefined;

export function LoginForm() {
  const [state, action] = useActionState(logIn, undefined);
  const next = useSearchParams().get("next") ?? "";
  const e = state?.errors ?? {};
  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="next" value={next} />
      <TextField name="email" type="email" label="Email" autoComplete="email" defaultValue={v(state?.values, "email")} error={e.email} required />
      <PasswordField name="password" label="Password" autoComplete="current-password" error={e.password} />
      <div className="flex justify-end">
        <Link href="/forgot-password" className="text-sm font-semibold text-forest underline decoration-leaf underline-offset-4">
          Forgot your password?
        </Link>
      </div>
      {state?.code === "bad_login" ? (
        <p role="status" aria-live="polite" className="rounded-2xl border border-saffron/30 bg-saffron/10 px-5 py-4 text-forest">
          You entered an incorrect email or password. Please try again or{" "}
          <Link href="/forgot-password" className={link}>
            reset your password
          </Link>
          .
        </p>
      ) : (
        <FormMessage state={state} />
      )}
      <SubmitButton pendingText="Logging in…" className="w-full py-3.5 text-lg">
        Log in
      </SubmitButton>
      <p className="text-center text-stone">
        New here?{" "}
        <Link href="/register" className={link}>
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function SignUpForm() {
  const [state, action] = useActionState(signUp, undefined);
  const e = state?.errors ?? {};
  const val = (k: string) => v(state?.values, k);
  return (
    <form action={action} noValidate className="space-y-5">
      <TextField name="name" label="Full name" autoComplete="name" defaultValue={val("name")} error={e.name} required />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="phone" type="tel" label="Mobile number" hint="We call or WhatsApp you on this." autoComplete="tel" defaultValue={val("phone")} error={e.phone} required />
        <TextField name="email" type="email" label="Email" hint="You log in with this." autoComplete="email" defaultValue={val("email")} error={e.email} required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <PasswordField name="password" label="Password" hint="At least 10 characters, with a number." autoComplete="new-password" error={e.password} />
        <PasswordField name="confirm" label="Confirm password" autoComplete="new-password" error={e.confirm} />
      </div>
      <label className="flex items-start gap-3">
        <input name="terms" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-forest" aria-invalid={e.terms ? true : undefined} />
        <span className="text-stone">
          I agree to the{" "}
          <Link href="/terms" className={link}>
            Terms & Conditions
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className={link}>
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <FieldError id="err-terms" msg={e.terms} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Creating your account…" className="w-full py-3.5 text-lg">
        Create account
      </SubmitButton>
      <p className="text-center text-stone">
        Already have an account?{" "}
        <Link href="/login" className={link}>
          Log in
        </Link>
      </p>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState(requestPasswordReset, undefined);
  return (
    <form action={action} noValidate className="space-y-5">
      <TextField name="email" type="email" label="Email" autoComplete="email" defaultValue={v(state?.values, "email")} error={state?.errors?.email} required />
      <FormMessage state={state} />
      <SubmitButton pendingText="Sending…" className="w-full py-3.5 text-lg">
        Email me a reset link
      </SubmitButton>
      <p className="text-center text-stone">
        Remembered it?{" "}
        <Link href="/login" className={link}>
          Log in
        </Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm() {
  const [state, action] = useActionState(resetPassword, undefined);
  const token = useSearchParams().get("token") ?? "";
  const e = state?.errors ?? {};
  if (!token) {
    return (
      <p className="rounded-2xl border border-saffron/30 bg-saffron/10 px-5 py-4 text-forest">
        This link is incomplete. <Link href="/forgot-password" className={link}>Ask for a new reset link</Link>.
      </p>
    );
  }
  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <PasswordField name="password" label="New password" hint="At least 10 characters, with a number." autoComplete="new-password" error={e.password} />
      <PasswordField name="confirm" label="Confirm new password" autoComplete="new-password" error={e.confirm} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…" className="w-full py-3.5 text-lg">
        Save new password
      </SubmitButton>
    </form>
  );
}
