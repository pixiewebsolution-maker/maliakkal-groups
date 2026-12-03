"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const defaultTopics = ["General question", "Donation", "Registration", "Water generator or E-Generator", "Tenders and vendor registration", "Feedback or complaint"];

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

export function ContactForm({ topics = defaultTopics }: { topics?: string[] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  function build(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Enter your name.";
    if (phone && !/^[+\d\s-]{8,16}$/.test(phone)) next.phone = "Enter a phone number with 8 to 15 digits.";
    if (!message) next.message = "Write a short message so we know how to help.";
    setErrors(next);
    if (Object.keys(next).length) return null;

    const lines = [`Topic: ${topic}`, `Name: ${name}`];
    if (phone) lines.push(`Phone: ${phone}`);
    if (email) lines.push(`Email: ${email}`);
    lines.push("", message);
    return { topic, text: lines.join("\n") };
  }

  function sendWhatsApp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const out = build(e.currentTarget);
    if (!out) return;
    window.open(`${site.whatsappHref}?text=${encodeURIComponent(out.text)}`, "_blank", "noopener,noreferrer");
    setSent("whatsapp");
  }

  function sendEmail(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    const out = build(form);
    if (!out) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(out.topic)}&body=${encodeURIComponent(out.text)}`;
    setSent("email");
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-stone/60 focus:border-leaf focus:outline-none focus-visible:outline-2 focus-visible:outline-leaf";

  return (
    <form onSubmit={sendWhatsApp} noValidate data-reveal className="shadow-card rounded-[2rem] bg-paper-2 p-7 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="font-semibold text-forest">Your name</span>
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {errors.name && <span id="err-name" className="mt-1.5 block text-sm text-saffron-2">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="font-semibold text-forest">Phone <span className="font-normal text-stone">(optional)</span></span>
          <input name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : undefined} />
          {errors.phone && <span id="err-phone" className="mt-1.5 block text-sm text-saffron-2">{errors.phone}</span>}
        </label>
        <label className="block">
          <span className="font-semibold text-forest">Email <span className="font-normal text-stone">(optional)</span></span>
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="font-semibold text-forest">What is it about?</span>
          <select name="topic" className={field} defaultValue={topics[0]}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="font-semibold text-forest">Message</span>
          <textarea name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-message" : undefined} />
          {errors.message && <span id="err-message" className="mt-1.5 block text-sm text-saffron-2">{errors.message}</span>}
        </label>
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-full bg-forest px-6 py-3 font-semibold text-paper transition-colors hover:bg-leaf">
          Send on WhatsApp
        </button>
        <button type="button" onClick={sendEmail} className="rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest transition-colors hover:bg-forest hover:text-paper">
          Send by email
        </button>
      </div>
      <p className="mt-4 text-sm text-stone" role="status">
        {sent === "whatsapp" && "WhatsApp opened with your message. Press send there to reach us."}
        {sent === "email" && "Your email app opened with your message. Press send there to reach us."}
        {!sent && "Your message opens in WhatsApp or your email app, ready to send."}
      </p>
    </form>
  );
}
