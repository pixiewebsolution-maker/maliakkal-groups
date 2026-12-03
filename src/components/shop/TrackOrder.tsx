"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { MessageCircle, PackageSearch } from "lucide-react";
import { formatINR } from "@/lib/shop";
import { shop, useShop } from "@/lib/store";
import { site } from "@/lib/site";

const field =
  "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-stone/60 focus:border-leaf focus:outline-none";

export function TrackOrder() {
  const params = useSearchParams();
  const { orders } = useShop();
  const [error, setError] = useState("");

  function ask(id: string, phone: string) {
    const text = `Hello, please share the status of my order ${id}.${phone ? ` My phone number is ${phone}.` : ""}`;
    window.open(`${site.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const id = String(data.get("id") ?? "").trim().toUpperCase();
    const phone = String(data.get("phone") ?? "").trim();
    if (!/^MG-\d{6}-\d{4}$/.test(id)) {
      setError("Enter the order number in the form MG-261203-1234. You will find it in your WhatsApp message.");
      return;
    }
    setError("");
    ask(id, phone);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <form onSubmit={submit} noValidate className="shadow-card self-start rounded-[2rem] bg-paper-2 p-7 md:p-9">
        <PackageSearch className="h-9 w-9 text-leaf" aria-hidden />
        <h2 className="display mt-3 text-3xl text-forest">Find your order</h2>
        <label className="mt-5 block">
          <span className="font-semibold text-forest">Order number</span>
          <input
            name="id"
            defaultValue={params.get("id") ?? ""}
            placeholder="MG-261203-1234"
            className={`${field} uppercase`}
            aria-invalid={!!error}
            aria-describedby={error ? "e-id" : undefined}
          />
          {error ? <span id="e-id" className="mt-1 block text-sm text-saffron-2">{error}</span> : null}
        </label>
        <label className="mt-4 block">
          <span className="font-semibold text-forest">
            Phone used for the order <span className="font-normal text-stone">(optional)</span>
          </span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 font-semibold text-paper hover:bg-leaf">
          <MessageCircle className="h-4 w-4" aria-hidden />
          Ask for the status on WhatsApp
        </button>
        <p className="mt-3 text-sm text-stone">
          Our team replies with the latest status. You can also call customer care on {site.customerCare}.
        </p>
      </form>

      <div>
        <h2 className="display text-3xl text-forest">Orders sent from this device</h2>
        {orders.length ? (
          <>
            <ul className="mt-5 space-y-4">
              {orders.map((o) => (
                <li key={o.id} className="rounded-[1.5rem] border border-line bg-paper-2 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-forest">{o.id}</p>
                    <p className="text-sm text-stone">
                      {new Date(o.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                  <ul className="mt-2 text-sm text-stone">
                    {o.lines.map((l) => (
                      <li key={l.id}>
                        {l.qty} × {l.name}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm">
                      Sent on WhatsApp, waiting for confirmation{o.total ? ` · ${formatINR(o.total)}` : ""}
                    </p>
                    <button
                      type="button"
                      onClick={() => ask(o.id, o.phone)}
                      className="rounded-full border-2 border-forest px-4 py-1.5 text-sm font-semibold text-forest hover:bg-forest hover:text-paper"
                    >
                      Ask for status
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => shop.forgetOrders()} className="mt-4 text-sm font-semibold text-stone underline underline-offset-4 hover:text-saffron-2">
              Clear this list from this device
            </button>
          </>
        ) : (
          <p className="mt-4 text-stone">
            Orders you send from this browser appear here, so you don&apos;t have to remember the number.
          </p>
        )}
      </div>
    </div>
  );
}
