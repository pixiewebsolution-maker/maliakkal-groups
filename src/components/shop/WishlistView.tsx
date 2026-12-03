"use client";

import Link from "next/link";
import { productById, type Product } from "@/lib/shop";
import { useShop } from "@/lib/store";
import { ProductCard } from "./ProductCard";

export function WishlistView() {
  const { wishlist } = useShop();
  const items = wishlist.map(productById).filter((p): p is Product => !!p);

  if (!items.length) {
    return (
      <div className="mx-auto max-w-xl rounded-[2rem] bg-paper-2 p-10 text-center">
        <h2 className="display text-4xl text-forest">Nothing saved yet</h2>
        <p className="mt-3 text-stone">Tap the heart on any product to keep it here for later.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-full bg-forest px-6 py-3 font-semibold text-paper hover:bg-leaf">
          Go to the shop
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => (
        <li key={p.id} className="flex">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
