"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { accountsOpen, site, waLink } from "@/lib/site";

type Mode = "login" | "register";
type Field = "name" | "phone" | "email" | "id" | "password" | "confirm" | "terms";
type Errors = Partial<Record<Field, string>>;

const input =
  "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-stone/60 focus:border-leaf focus:outline-none focus-visible:outline-2 focus-visible:outline-leaf";

function validate(mode: Mode, data: FormData): Errors {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const e: Errors = {};
  const phoneOk = (v: string) => /^[+\d\s-]{8,16}$/.test(v);
  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  if (mode === "login") {
    const id = get("id");
    if (!id) e.id = "Enter your phone number or email.";
    else if (!phoneOk(id) && !emailOk(id)) e.id = "Enter a valid phone number or email address.";
    if (!get("password")) e.password = "Enter your password.";
    return e;
  }

  if (!get("name")) e.name = "Enter your full name.";
  if (!get("phone")) e.phone = "Enter your phone number.";
  else if (!phoneOk(get("phone"))) e.phone = "Enter a phone number with 8 to 15 digits.";
  if (get("email") && !emailOk(get("email"))) e.email = "Enter a valid email address, or leave it empty.";
  const pw = String(data.get("password") ?? "");
  if (pw.length < 8) e.password = "Use at least 8 characters.";
  if (String(data.get("confirm") ?? "") !== pw) e.confirm = "The passwords do not match.";
  if (!data.get("terms")) e.terms = "Agree to the terms and privacy policy to continue.";
  return e;
}

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? (
    <span id={id} className="mt-1.5 block text-sm text-saffron-2">
      {msg}
    </span>
  ) : null;
}

export function AuthForm({ mode }: { mode: Mode }) {
  const [errors, setErrors] = useState<Errors>({});
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState(false);

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const next = validate(mode, data);
    setErrors(next);
    if (Object.keys(next).length) return;

    if (!accountsOpen) {
      // Nothing is sent or stored. Connect an auth backend here
      // (for example Better Auth or Supabase) and set accountsOpen to true.
      setNotice(true);
      return;
    }
  }

  const a = (f: Field) => ({
    "aria-invalid": !!errors[f],
    "aria-describedby": errors[f] ? `err-${f}` : undefined,
  });

  const passwordField = (name: "password" | "confirm", label: string, autoComplete: string) => (
    <label className="block">
      <span className="font-semibold text-forest">{label}</span>
      <span className="relative block">
        <input name={name} type={show ? "text" : "password"} autoComplete={autoComplete} className={`${input} pr-12`} {...a(name)} />
        {name === "password" ? (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute top-1/2 right-2 mt-1 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-stone hover:bg-forest/8 hover:text-forest"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
          </button>
        ) : null}
      </span>
      <Err id={`err-${name}`} msg={errors[name]} />
    </label>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {mode === "register" ? (
        <>
          <label className="block">
            <span className="font-semibold text-forest">Full name</span>
            <input name="name" autoComplete="name" className={input} {...a("name")} />
            <Err id="err-name" msg={errors.name} />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="font-semibold text-forest">Phone</span>
              <input name="phone" type="tel" autoComplete="tel" className={input} {...a("phone")} />
              <Err id="err-phone" msg={errors.phone} />
            </label>
            <label className="block">
              <span className="font-semibold text-forest">
                Email <span className="font-normal text-stone">(optional)</span>
              </span>
              <input name="email" type="email" autoComplete="email" className={input} {...a("email")} />
              <Err id="err-email" msg={errors.email} />
            </label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {passwordField("password", "Password", "new-password")}
            {passwordField("confirm", "Confirm password", "new-password")}
          </div>
          <label className="flex items-start gap-3">
            <input name="terms" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-forest" {...a("terms")} />
            <span className="text-stone">
              I agree to the{" "}
              <Link href="/terms" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                terms of service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
                privacy policy
              </Link>
              .
            </span>
          </label>
          <Err id="err-terms" msg={errors.terms} />
        </>
      ) : (
        <>
          <label className="block">
            <span className="font-semibold text-forest">Phone or email</span>
            <input name="id" autoComplete="username" className={input} {...a("id")} />
            <Err id="err-id" msg={errors.id} />
          </label>
          {passwordField("password", "Password", "current-password")}
          <div className="flex justify-end">
            <a
              href={waLink("Hello, I need help resetting my Maliakkal account password.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-forest underline decoration-leaf underline-offset-4"
            >
              Forgot your password?
            </a>
          </div>
        </>
      )}

      <button
        type="submit"
        className="w-full rounded-full bg-forest px-6 py-3.5 text-lg font-semibold text-paper transition-colors hover:bg-leaf"
      >
        {mode === "login" ? "Log in" : "Create account"}
      </button>

      <div role="status" aria-live="polite">
        {notice ? (
          <div className="rounded-2xl border border-saffron/30 bg-saffron/8 p-5">
            <p className="font-semibold text-forest">Online accounts are not open yet.</p>
            <p className="mt-1 text-stone">
              Nothing you typed has been saved. Until accounts open, message us on WhatsApp and we will help you
              there.
            </p>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-forest px-5 py-2.5 font-semibold text-paper hover:bg-leaf"
            >
              Chat on WhatsApp
            </a>
          </div>
        ) : null}
      </div>

      <p className="text-center text-stone">
        {mode === "login" ? (
          <>
            New here?{" "}
            <Link href="/register" className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4">
              Log in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
