"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, products, type CategoryId } from "@/lib/shop";
import { ProductCard } from "./ProductCard";

const norm = (s: string) => s.toLowerCase().normalize("NFKD");

export function ShopBrowser({ initialQuery = "" }: { initialQuery?: string }) {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState(initialQuery);

  const list = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    return products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!words.length) return true;
      const hay = norm(`${p.name} ${p.text} ${p.keywords ?? ""} ${categories.find((c) => c.id === p.category)?.name}`);
      return words.every((w) => hay.includes(w));
    });
  }, [cat, q]);

  const groups = categories
    .map((c) => ({ ...c, items: list.filter((p) => p.category === c.id) }))
    .filter((g) => g.items.length);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[{ id: "all" as const, name: "All products" }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
              className={`rounded-full border px-4 py-2 font-semibold transition-colors ${
                cat === c.id ? "border-forest bg-forest text-paper" : "border-forest/15 bg-paper-2 text-forest hover:border-leaf"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-80">
          <span className="sr-only">Search the shop</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-stone" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-full border border-line bg-paper-2 py-3 pr-10 pl-11 text-ink placeholder:text-stone/70 focus:border-leaf focus:outline-none"
          />
          {q ? (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-stone hover:bg-forest/8"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          ) : null}
        </label>
      </div>

      <p className="mt-6 text-sm text-stone" role="status">
        {list.length === 0
          ? `Nothing matches “${q}”. Try another word, or ask us on WhatsApp.`
          : `${list.length} ${list.length === 1 ? "product" : "products"}`}
      </p>

      <div className="mt-8 space-y-14">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`cat-${g.id}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id={`cat-${g.id}`} className="display text-[clamp(2rem,3.6vw,3rem)] text-forest">
                {g.name}
              </h2>
              <p className="text-stone">{g.text}</p>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {g.items.map((p) => (
                <li key={p.id} className="flex">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
