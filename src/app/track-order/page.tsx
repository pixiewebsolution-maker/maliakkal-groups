import type { Metadata } from "next";
import { Suspense } from "react";
import { SimpleHero } from "@/components/SimpleHero";
import { TrackOrder } from "@/components/shop/TrackOrder";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Check the status of an order you placed with Maliakkal Groups.",
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  return (
    <>
      <SimpleHero
        title="Track your order"
        intro={<p>Enter your order number and we will reply on WhatsApp with where your order is.</p>}
      />
      <section className="container-x pb-24">
        <Suspense>
          <TrackOrder />
        </Suspense>
      </section>
    </>
  );
}
