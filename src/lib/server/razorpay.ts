import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Razorpay, called over its REST API (no SDK needed).
 * Online payment is switched on only when both keys are set; until then the portal
 * works without taking the application fee.
 */
export function razorpayEnabled() {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export const razorpayKeyId = () => process.env.RAZORPAY_KEY_ID ?? "";

export class RazorpayError extends Error {}

export async function createOrder({ amount, receipt, notes }: { amount: number; receipt: string; notes: Record<string, string> }) {
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    // Receipts are limited to 40 characters.
    body: JSON.stringify({ amount, currency: "INR", receipt: receipt.slice(0, 40), notes }),
    cache: "no-store",
  });
  const body = (await res.json().catch(() => ({}))) as { id?: string; amount?: number; error?: { description?: string } };
  if (!res.ok || !body.id) {
    console.error("[razorpay] order failed", res.status, body.error?.description);
    throw new RazorpayError(body.error?.description || "The payment could not be started.");
  }
  return { id: body.id, amount: body.amount ?? amount };
}

function safeEqualHex(a: string, b: string) {
  const x = Buffer.from(a, "utf8");
  const y = Buffer.from(b, "utf8");
  return x.length === y.length && timingSafeEqual(x, y);
}

/** The checkout returns a signature: HMAC-SHA256 of "order_id|payment_id" with the key secret. */
export function verifyPaymentSignature(orderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", process.env.RAZORPAY_KEY_SECRET ?? "").update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqualHex(expected, signature);
}

/** Webhooks carry X-Razorpay-Signature: HMAC-SHA256 of the raw body with the webhook secret. */
export function verifyWebhookSignature(rawBody: string, signature: string) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqualHex(expected, signature);
}
