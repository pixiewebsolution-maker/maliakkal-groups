"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Minus, Plus, Trash2 } from "lucide-react";
import { formatINR, MIN_DELIVERY_ORDER, productById, type Product } from "@/lib/shop";
import { newOrderId, shop, useShop, type SavedOrder } from "@/lib/store";
import { site } from "@/lib/site";
import { CategoryIcon } from "./ProductCard";

type Errors = Partial<Record<"name" | "phone" | "address", string>>;

const field =
  "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-stone/60 focus:border-leaf focus:outline-none";

export function CartView() {
  const { cart } = useShop();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<SavedOrder | null>(null);

  const lines = cart
    .map((l) => ({ ...l, product: productById(l.id) }))
    .filter((l): l is { id: string; qty: number; product: Product } => !!l.product);
  const priced = lines.filter((l) => l.product.price !== null);
  const total = priced.reduce((s, l) => s + (l.product.price ?? 0) * l.qty, 0);
  const onRequest = lines.length - priced.length;
  const hasNutrition = lines.some((l) => l.product.category === "nutrition");

  function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const phone = get("phone");
    const address = get("address");
    const pincode = get("pincode");
    const notes = get("notes");

    const next: Errors = {};
    if (!name) next.name = "Enter your name.";
    if (!/^[+\d\s-]{8,16}$/.test(phone)) next.phone = "Enter a phone number with 8 to 15 digits.";
    if (!address) next.address = "Enter the delivery address, or write “store pickup”.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const id = newOrderId();
    const text = [
      `New order ${id}`,
      "",
      ...lines.map(
        (l) =>
          `• ${l.qty} × ${l.product.name} — ${l.product.price === null ? "price on request" : formatINR(l.product.price * l.qty)}`,
      ),
      "",
      `Total for priced items: ${formatINR(total)}${onRequest ? ` (+ ${onRequest} item${onRequest > 1 ? "s" : ""} on request)` : ""}`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Address: ${address}${pincode ? `, ${pincode}` : ""}`,
      ...(notes ? [`Notes: ${notes}`] : []),
    ].join("\n");

    const order: SavedOrder = {
      id,
      date: new Date().toISOString(),
      lines: lines.map((l) => ({ id: l.id, name: l.product.name, qty: l.qty, price: l.product.price })),
      total,
      name,
      phone,
    };
    window.open(`${site.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    shop.addOrder(order);
    setSent(order);
  }

  if (sent) {
    return (
      <div className="shadow-card mx-auto max-w-2xl rounded-[2rem] bg-paper-2 p-8 text-center md:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-leaf" aria-hidden />
        <h2 className="display mt-4 text-4xl text-forest">Order {sent.id} is ready to send</h2>
        <p className="mt-4 text-stone">
          WhatsApp opened with your order. Press send there so it reaches us; our team will confirm the price,
          delivery and payment. Keep your order number to track it.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={`/track-order?id=${sent.id}`} className="rounded-full bg-forest px-6 py-3 font-semibold text-paper hover:bg-leaf">
            Track this order
          </Link>
          <Link href="/shop" className="rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest hover:bg-forest hover:text-paper">
            Keep shopping
          </Link>
        </div>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <div className="mx-auto max-w-xl rounded-[2rem] bg-paper-2 p-10 text-center">
        <h2 className="display text-4xl text-forest">Your cart is empty</h2>
        <p className="mt-3 text-stone">Browse the shop and add what you need.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-full bg-forest px-6 py-3 font-semibold text-paper hover:bg-leaf">
          Go to the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
      <div>
        <ul className="divide-y divide-line border-y border-line">
          {lines.map((l) => (
            <li key={l.id} className="flex gap-4 py-5">
              <CategoryIcon category={l.product.category} className="h-16 w-16 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-forest">{l.product.name}</p>
                <p className="mt-0.5 text-sm text-stone">
                  {l.product.price === null ? "Price on request" : `${formatINR(l.product.price)} each`}
                  {l.product.priceNote ? `, ${l.product.priceNote}` : ""}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => shop.setQty(l.id, l.qty - 1)}
                      aria-label={`One fewer ${l.product.name}`}
                      className="grid h-9 w-9 place-items-center rounded-full text-forest hover:bg-forest/8"
                    >
                      <Minus className="h-4 w-4" aria-hidden />
                    </button>
                    <span className="w-8 text-center font-semibold" aria-live="polite">
                      {l.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => shop.setQty(l.id, l.qty + 1)}
                      aria-label={`One more ${l.product.name}`}
                      className="grid h-9 w-9 place-items-center rounded-full text-forest hover:bg-forest/8"
                    >
                      <Plus className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => shop.remove(l.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone hover:text-saffron-2"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                    Remove
                  </button>
                </div>
              </div>
              <p className="shrink-0 font-semibold text-forest">
                {l.product.price === null ? "—" : formatINR(l.product.price * l.qty)}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-1 text-right">
          <p className="text-lg">
            Total for priced items: <span className="display text-3xl text-forest">{formatINR(total)}</span>
          </p>
          {onRequest ? (
            <p className="text-sm text-stone">
              Plus {onRequest} item{onRequest > 1 ? "s" : ""} priced on request. We confirm the final amount with you.
            </p>
          ) : null}
          {hasNutrition ? (
            <p className="text-sm text-stone">
              Home delivery of pharmacy products needs an order of at least {formatINR(MIN_DELIVERY_ORDER)}. Delivery is free.
            </p>
          ) : null}
        </div>
      </div>

      <form onSubmit={placeOrder} noValidate className="shadow-card self-start rounded-[2rem] bg-paper-2 p-7 md:p-9">
        <h2 className="display text-3xl text-forest">Delivery details</h2>
        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="font-semibold text-forest">Name</span>
            <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
            {errors.name ? <span id="e-name" className="mt-1 block text-sm text-saffron-2">{errors.name}</span> : null}
          </label>
          <label className="block">
            <span className="font-semibold text-forest">Phone</span>
            <input name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "e-phone" : undefined} />
            {errors.phone ? <span id="e-phone" className="mt-1 block text-sm text-saffron-2">{errors.phone}</span> : null}
          </label>
          <label className="block">
            <span className="font-semibold text-forest">Address</span>
            <textarea name="address" rows={3} autoComplete="street-address" className={field} aria-invalid={!!errors.address} aria-describedby={errors.address ? "e-address" : undefined} />
            {errors.address ? <span id="e-address" className="mt-1 block text-sm text-saffron-2">{errors.address}</span> : null}
          </label>
          <label className="block">
            <span className="font-semibold text-forest">
              PIN code <span className="font-normal text-stone">(optional)</span>
            </span>
            <input name="pincode" inputMode="numeric" autoComplete="postal-code" className={field} />
          </label>
          <label className="block">
            <span className="font-semibold text-forest">
              Notes <span className="font-normal text-stone">(optional)</span>
            </span>
            <textarea name="notes" rows={2} className={field} placeholder="Preferred time, prescription details…" />
          </label>
        </div>
        <button type="submit" className="mt-6 w-full rounded-full bg-forest px-6 py-3.5 text-lg font-semibold text-paper transition-colors hover:bg-leaf">
          Send order on WhatsApp
        </button>
        <p className="mt-3 text-sm text-stone">
          Nothing is charged now. See{" "}
          <Link href="/refunds" className="font-semibold text-forest underline decoration-leaf underline-offset-4">
            shipping, cancellation and refunds
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
