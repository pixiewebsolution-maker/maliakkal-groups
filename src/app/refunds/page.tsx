import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping, cancellation and refunds",
  description: "How Maliakkal Groups ships orders, and how cancellations, returns and refunds work.",
  alternates: { canonical: "/refunds" },
};

const link = "font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4";

export default function RefundsPage() {
  return (
    <LegalPage
      title="Shipping, cancellation and refunds"
      updated="December 2026"
      intro={
        <p>
          This page explains how we deliver products you buy from {site.name}, and what happens if you cancel an
          order or receive damaged goods. Registration fees and booking fees have their own terms, shown where you
          pay them.
        </p>
      }
      sections={[
        {
          title: "Shipping",
          body: (
            <p>
              Goods are shipped across India by our courier partners and India Post. Delivery takes at least 7 days
              and at most 14 days. Made-to-order products, such as the Water Filter Plant, take about 30 days.
            </p>
          ),
        },
        {
          title: "Cancelling an order",
          body: (
            <p>
              You can cancel an order and get a refund before we confirm it. Once an order is confirmed and shipped,
              it cannot be cancelled.
            </p>
          ),
        },
        {
          title: "Returns",
          body: (
            <p>
              We accept returns only for goods that arrive damaged. Report the damage to customer care on{" "}
              <a href={site.phoneHref} className={link}>
                {site.phone}
              </a>{" "}
              within one day of delivery, and we will collect the goods within 7 days.
            </p>
          ),
        },
        {
          title: "Refunds",
          body: (
            <p>
              Prepaid orders cancelled before confirmation are refunded the same day. The money takes about 5 to 7
              business days to reach your original payment method.
            </p>
          ),
        },
        {
          title: "Payments",
          body: (
            <p>
              Online payments are handled by trusted third-party payment processors that follow the PCI-DSS security
              standard. We never see or store your card details.
            </p>
          ),
        },
        {
          title: "Contact us",
          body: (
            <p>
              Questions about an order? Call {site.phone}, WhatsApp us, or email{" "}
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
