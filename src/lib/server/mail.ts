import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { site } from "@/lib/site";

let transport: Transporter | null | undefined;

function getTransport() {
  if (transport !== undefined) return transport;
  transport = process.env.SMTP_HOST
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
      })
    : null;
  return transport;
}

export const siteUrl = () => (process.env.SITE_URL || site.url).replace(/\/$/, "");

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Sends a plain, readable email. Paragraphs are separated by blank lines.
 * Never throws: a failed email is logged so it can't break a registration.
 */
export async function sendMail({ to, subject, text }: { to: string; subject: string; text: string }) {
  const footer = `\n\nMaliakkal Groups\nCall or WhatsApp ${site.phone}\n${siteUrl()}`;
  const body = text + footer;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#133a2a;max-width:560px">${body
    .split(/\n{2,}/)
    .map((p) => `<p>${escape(p).replace(/\n/g, "<br>").replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>')}</p>`)
    .join("")}</div>`;

  const t = getTransport();
  if (!t) {
    console.info(`[mail] SMTP not configured. Would send to ${to}: ${subject}\n${body}`);
    return false;
  }
  try {
    await t.sendMail({ from: process.env.MAIL_FROM || `Maliakkal Groups <${site.email}>`, to, subject, text: body, html });
    return true;
  } catch (err) {
    console.error(`[mail] Failed to send "${subject}" to ${to}:`, err);
    return false;
  }
}
