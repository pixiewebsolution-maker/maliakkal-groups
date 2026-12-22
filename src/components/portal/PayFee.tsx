"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Lock } from "lucide-react";
import { confirmApplicationPayment, startApplicationPayment } from "@/lib/actions/portal";
import { APPLICATION_FEE, formatPaise } from "@/lib/portal";

type RazorpayResponse = { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string };
type RazorpayInstance = { open: () => void; on: (event: string, cb: (r: { error?: { description?: string } }) => void) => void };
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadCheckout() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

/** "Pay ₹2,388.32" for an application waiting for its fee. Opens Razorpay Checkout. */
export function PayFee({ applicationId }: { applicationId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function pay() {
    setBusy(true);
    setMessage("");
    const [loaded, start] = await Promise.all([loadCheckout(), startApplicationPayment(applicationId)]);
    if (!start.ok) {
      setMessage(start.message);
      setBusy(false);
      return;
    }
    if (!loaded || !window.Razorpay) {
      setMessage("The payment window couldn't load. Check your internet connection and try again.");
      setBusy(false);
      return;
    }
    const rzp = new window.Razorpay({
      key: start.keyId,
      amount: start.amount,
      currency: "INR",
      order_id: start.orderId,
      name: "Maliakkal Groups",
      description: start.description,
      prefill: { name: start.name, email: start.email, contact: start.phone },
      theme: { color: "#133a2a" },
      modal: { ondismiss: () => setBusy(false) },
      handler: async (r: RazorpayResponse) => {
        const done = await confirmApplicationPayment({ orderId: r.razorpay_order_id, paymentId: r.razorpay_payment_id, signature: r.razorpay_signature });
        if (done.ok) {
          router.replace(`/portal/applications/${applicationId}?new=1`);
          router.refresh();
        } else {
          setMessage(done.message);
          setBusy(false);
        }
      },
    });
    rzp.on("payment.failed", (r) => setMessage(r.error?.description ? `Payment failed: ${r.error.description}. You can try again.` : "Payment failed. You can try again."));
    rzp.open();
  }

  return (
    <div>
      <button
        type="button"
        onClick={pay}
        disabled={busy}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-lg font-semibold text-paper hover:bg-leaf disabled:cursor-wait disabled:opacity-70"
      >
        {busy ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> : <Lock className="h-4.5 w-4.5" aria-hidden />}
        Pay {formatPaise(APPLICATION_FEE.total)}
      </button>
      <p className="mt-3 max-w-md text-sm text-stone">
        Paid securely through Razorpay. By paying you agree to our{" "}
        <a href="/terms" target="_blank" rel="noopener" className="font-semibold text-forest underline decoration-leaf underline-offset-4">Terms &amp; Conditions</a>{" "}
        and{" "}
        <a href="/refunds" target="_blank" rel="noopener" className="font-semibold text-forest underline decoration-leaf underline-offset-4">Cancellation &amp; Refund Policy</a>.
        The application fee is not refunded once the application is submitted.
      </p>
      <p role="status" aria-live="polite" className={message ? "mt-3 rounded-2xl border border-saffron/30 bg-saffron/10 px-4 py-3 text-forest" : "sr-only"}>
        {message}
      </p>
    </div>
  );
}

/** ₹2,024 + 18% GST = ₹2,388.32, as a small breakdown. */
export function FeeBreakdown() {
  const f = APPLICATION_FEE;
  return (
    <dl className="grid max-w-sm grid-cols-[1fr_auto] gap-x-6 gap-y-1 text-forest">
      <dt>Application fee (Except Transport and Taxes)</dt>
      <dd className="text-right tabular-nums">{formatPaise(f.base)}</dd>
      <dt>GST ({f.gstRate}%)</dt>
      <dd className="text-right tabular-nums">{formatPaise(f.gst)}</dd>
      <dt className="border-t border-line pt-1 font-semibold">Total</dt>
      <dd className="border-t border-line pt-1 text-right font-semibold tabular-nums">{formatPaise(f.total)}</dd>
    </dl>
  );
}
