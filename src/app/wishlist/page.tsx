import type { Metadata } from "next";
import { SimpleHero } from "@/components/SimpleHero";
import { WishlistView } from "@/components/shop/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist",
  alternates: { canonical: "/wishlist" },
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <>
      <SimpleHero title="Wishlist" intro={<p>Products you saved for later. They stay on this device until you remove them.</p>} />
      <section className="container-x pb-24">
        <WishlistView />
      </section>
    </>
  );
}
