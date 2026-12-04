import { markPaymentPaid } from "@/lib/server/application-fee";
import { verifyWebhookSignature } from "@/lib/server/razorpay";

/**
 * Razorpay webhook (Dashboard > Webhooks): events payment.captured and order.paid.
 * A backup for when the vendor closes the browser right after paying, so the
 * checkout never reports back. Set RAZORPAY_WEBHOOK_SECRET to the webhook's secret.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  if (!verifyWebhookSignature(raw, signature)) return new Response("Invalid signature", { status: 400 });

  let event: { event?: string; payload?: { payment?: { entity?: { id?: string; order_id?: string; status?: string } } } };
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }

  const p = event.payload?.payment?.entity;
  if ((event.event === "payment.captured" || event.event === "order.paid") && p?.id && p.order_id) {
    await markPaymentPaid(p.order_id, p.id);
  }
  return Response.json({ ok: true });
}
