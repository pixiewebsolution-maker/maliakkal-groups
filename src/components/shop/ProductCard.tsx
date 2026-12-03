"use client";

import { Check, ClipboardCheck, Droplets, Heart, Pill, ShoppingBag, Wrench } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { formatINR, type CategoryId, type Product } from "@/lib/shop";
import { shop, useShop } from "@/lib/store";

const icons: Record<CategoryId, typeof Pill> = {
  nutrition: Pill,
  water: Droplets,
  services: Wrench,
  registrations: ClipboardCheck,
};

const tiles: Record<CategoryId, string> = {
  nutrition: "bg-lime/40 text-forest",
  water: "bg-water text-forest",
  services: "bg-paper text-forest",
  registrations: "bg-saffron/15 text-saffron-2",
};

export function CategoryIcon({ category, className = "" }: { category: CategoryId; className?: string }) {
  const Icon = icons[category];
  return (
    <span className={`grid place-items-center rounded-2xl ${tiles[category]} ${className}`}>
      <Icon className="h-1/2 w-1/2" aria-hidden strokeWidth={1.6} />
    </span>
  );
}

export function PriceTag({ product }: { product: Product }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className="display text-2xl text-forest">
        {product.price === null ? "Price on request" : formatINR(product.price)}
      </span>
      {product.priceNote ? <span className="text-sm text-stone">{product.priceNote}</span> : null}
    </p>
  );
}

export function WishButton({ id, name }: { id: string; name: string }) {
  const { wishlist } = useShop();
  const on = wishlist.includes(id);
  return (
    <button
      type="button"
      onClick={() => shop.toggleWish(id)}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors ${
        on ? "border-saffron bg-saffron text-white" : "border-line text-forest hover:border-saffron hover:text-saffron"
      }`}
    >
      <Heart className="h-4.5 w-4.5" fill={on ? "currentColor" : "none"} aria-hidden />
    </button>
  );
}

export function AddButton({ product, className = "" }: { product: Product; className?: string }) {
  const { cart } = useShop();
  const [added, setAdded] = useState(false);
  const inCart = cart.find((l) => l.id === product.id)?.qty ?? 0;
  return (
    <button
      type="button"
      onClick={() => {
        shop.add(product.id);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-leaf ${className}`}
    >
      {added ? <Check className="h-4 w-4" aria-hidden /> : <ShoppingBag className="h-4 w-4" aria-hidden />}
      {added ? "Added" : product.price === null ? "Add to enquiry" : "Add to cart"}
      {inCart > 0 && !added ? <span className="rounded-full bg-paper/20 px-2 text-sm">{inCart}</span> : null}
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article id={product.id} className="lift flex scroll-mt-32 flex-col rounded-[1.5rem] bg-paper-2 p-5">
      {product.image ? (
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
            <Image src={product.image} alt="" fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-contain p-3" />
          </div>
          <div className="absolute top-2 right-2">
            <WishButton id={product.id} name={product.name} />
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-3">
          <CategoryIcon category={product.category} className="h-14 w-14" />
          <WishButton id={product.id} name={product.name} />
        </div>
      )}
      <h3 className="mt-4 font-semibold leading-snug text-forest">{product.name}</h3>
      <p className="mt-1.5 flex-1 text-sm text-stone">{product.text}</p>
      <div className="mt-4">
        <PriceTag product={product} />
      </div>
      <AddButton product={product} className="mt-4 w-full" />
    </article>
  );
}
