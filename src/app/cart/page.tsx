import type { Metadata } from "next";
import { SimpleHero } from "@/components/SimpleHero";
import { CartView } from "@/components/shop/CartView";

export const metadata: Metadata = {
  title: "Your cart",
  alternates: { canonical: "/cart" },
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <SimpleHero title="Your cart" intro={<p>Check your items, add your delivery details and send the order on WhatsApp.</p>} />
      <section className="container-x pb-24">
        <CartView />
      </section>
    </>
  );
}
