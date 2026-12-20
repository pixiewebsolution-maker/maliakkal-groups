import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, legalLink } from "@/components/LegalPage";
import { site } from "@/lib/site";
import { REPLY_DAYS } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: `How ${site.name} delivers Food & Foods orders and products, how long delivery takes, and how online services are delivered.`,
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <LegalPage
      title="Shipping & Delivery Policy"
      updated="December 2026"
      intro={
        <p>
          This policy explains how {site.legalName} (trading as {site.name}) delivers what you buy from us: physical
          goods, such as Food &amp; Foods packages and machines, and online services, such as tender applications and
          registrations.
        </p>
      }
      sections={[
        {
          title: "Where we deliver",
          body: (
            <p>
              We deliver across India. For an order outside India, we tell you the delivery time and any delivery charge
              before you pay, and you can choose not to go ahead.
            </p>
          ),
        },
        {
          title: "How long delivery takes",
          body: (
            <ul>
              <li>
                <strong className="text-forest">Food (Ready to Eat &amp; Drink) and Foods (Ready to Cook):</strong> 7 to
                14 days from when we confirm your order.
              </li>
              <li>
                <strong className="text-forest">Made-to-order products, such as AWG water machines and the E-Generator:</strong>{" "}
                about 30 days from when we confirm your order. We confirm the exact date with you.
              </li>
            </ul>
          ),
        },
        {
          title: "How we send orders",
          body: (
            <p>
              Orders are sent by courier or India Post. Large machines are delivered by our transport partner, and
              installation is arranged with you. When your order is dispatched, we send you the tracking details by phone,
              WhatsApp or email.
            </p>
          ),
        },
        {
          title: "Delivery charges",
          body: (
            <p>
              Any delivery charge is shown to you, and agreed, before you pay. We do not add delivery charges after you
              have paid.
            </p>
          ),
        },
        {
          title: "Collecting through a church",
          body: (
            <p>
              Registered BPL families can collect their Food &amp; Foods packages at a participating local church,
              under the supervision of our authorised Group 4S (Ex-Military Teams) representatives. We tell you where and when to
              collect.
            </p>
          ),
        },
        {
          title: "Online services",
          body: (
            <p>
              Tender application fees, Advisory Board registration fees and donations are for services, not goods, so
              nothing is shipped. Your confirmation and receipt are shown on screen straight after payment, and you can
              see them in your account on the tender portal. We reply to tender applications and registrations within{" "}
              {REPLY_DAYS} days by phone, WhatsApp, email or post.
            </p>
          ),
        },
        {
          title: "Delays and damaged goods",
          body: (
            <>
              <p>
                If a delivery is delayed beyond the times above, we tell you and give you a new date. If it is delayed by
                more than 7 days beyond that, you can cancel the order for a full refund.
              </p>
              <p>
                If goods arrive damaged, opened or wrong, tell us within 24 hours of delivery. Our{" "}
                <Link href="/refunds" className={legalLink}>Cancellation &amp; Refund Policy</Link> explains what happens
                next.
              </p>
            </>
          ),
        },
        {
          title: "Contact us",
          body: (
            <>
              <p>For questions about a delivery, contact us.</p>
              <LegalContact />
            </>
          ),
        },
      ]}
    />
  );
}
