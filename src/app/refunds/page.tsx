import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, legalLink } from "@/components/LegalPage";
import { site } from "@/lib/site";
import { ADVISORY_FEE_TEXT, FEE_TEXT } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: `When ${site.name} payments can be cancelled or refunded, how to ask for a refund, and how long it takes.`,
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage
      title="Cancellation & Refund Policy"
      updated="December 2026"
      intro={
        <p>
          This policy explains when a payment made to {site.legalName} (trading as {site.name}) can be cancelled or
          refunded, how to ask for a refund, and how long it takes. It covers every payment made on this website or
          through our payment links.
        </p>
      }
      sections={[
        {
          title: "Refunds at a glance",
          body: (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-base">
                <thead>
                  <tr className="border-b-2 border-forest/30 text-forest">
                    <th scope="col" className="py-2 pr-4 font-semibold">Payment</th>
                    <th scope="col" className="py-2 font-semibold">Can it be refunded?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line align-top">
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-forest">Tender application fee: {FEE_TEXT}</th>
                    <td className="py-3">No, once the application is submitted. Duplicate or failed payments are refunded.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-forest">Advisory Board registration: {ADVISORY_FEE_TEXT}</th>
                    <td className="py-3">No. Duplicate or failed payments are refunded.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-forest">Food &amp; Foods orders</th>
                    <td className="py-3">Yes, in full, if cancelled before dispatch, or if the goods arrive damaged or wrong.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-forest">Annual maintenance (₹4,999)</th>
                    <td className="py-3">Yes, in full, if cancelled before the first service visit.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-forest">Donations</th>
                    <td className="py-3">Only if made by mistake and reported within 7 days.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
        },
        {
          title: "Tender application fee",
          body: (
            <>
              <p>
                The tender application fee of {FEE_TEXT} pays for checking your application. It is not refunded once
                the application is submitted, whether or not the application is accepted.
              </p>
              <p>You can cancel an application without paying if you have not yet paid its fee.</p>
            </>
          ),
        },
        {
          title: "Advisory Board registration fee",
          body: (
            <p>
              The Advisory Board registration fee of {ADVISORY_FEE_TEXT} is paid only after we confirm your application, and
              it is not refunded.
            </p>
          ),
        },
        {
          title: "Food & Foods orders",
          body: (
            <>
              <p>
                <strong className="text-forest">Cancelling:</strong> you can cancel an order for a full refund until we
                dispatch it. Call or WhatsApp us with your order details. Once an order is dispatched, it cannot be
                cancelled.
              </p>
              <p>
                <strong className="text-forest">Damaged or wrong goods:</strong> if your order arrives damaged, opened or
                wrong, tell us within 24 hours of delivery, with photos of the package and the goods. We will collect the
                goods within 7 days and send a replacement or refund you in full, as you prefer.
              </p>
              <p>
                <strong className="text-forest">Other returns:</strong> Food &amp; Foods are food products, so for hygiene
                and safety we cannot take back goods that arrive in good condition.
              </p>
            </>
          ),
        },
        {
          title: "Annual maintenance",
          body: (
            <p>
              You can cancel an annual maintenance contract for a full refund before the first service visit. After the
              first visit, the fee is not refunded.
            </p>
          ),
        },
        {
          title: "Donations",
          body: (
            <p>
              Donations are not refunded. If you donated the wrong amount or paid twice by mistake, tell us within 7 days
              of the payment and we will refund the amount paid by mistake.
            </p>
          ),
        },
        {
          title: "Failed and duplicate payments",
          body: (
            <>
              <p>
                If money leaves your account but the payment fails, or the website does not confirm it, the amount is
                normally returned to you automatically by Razorpay and your bank within 5 to 7 working days. If it is not,
                contact us with the payment details and we will check it.
              </p>
              <p>If you are charged twice for the same thing, we refund the extra payment in full.</p>
            </>
          ),
        },
        {
          title: "How to ask for a refund",
          body: (
            <>
              <p>Email, call or WhatsApp us using the details at the end of this page, and include:</p>
              <ul>
                <li>your name and phone number</li>
                <li>what the payment was for, such as the order, tender or application number</li>
                <li>the payment date, the amount and the Razorpay payment ID (it starts with “pay_”)</li>
                <li>the reason for the refund, with photos if goods arrived damaged or wrong</li>
              </ul>
            </>
          ),
        },
        {
          title: "How long a refund takes",
          body: (
            <>
              <p>
                We reply to every refund request within 2 working days. Once a refund is approved, we start it within 2
                working days. It is always paid back to the card, UPI account or bank account you paid from.
              </p>
              <p>
                After we start it, the money normally reaches you within 5 to 7 working days, depending on your bank.
              </p>
            </>
          ),
        },
        {
          title: "Contact us",
          body: (
            <>
              <p>
                For a refund or cancellation, contact us. See also our{" "}
                <Link href="/terms" className={legalLink}>Terms &amp; Conditions</Link> and{" "}
                <Link href="/shipping" className={legalLink}>Shipping &amp; Delivery Policy</Link>.
              </p>
              <LegalContact />
            </>
          ),
        },
      ]}
    />
  );
}
