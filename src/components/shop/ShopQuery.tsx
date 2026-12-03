"use client";

import { useSearchParams } from "next/navigation";
import { ShopBrowser } from "./ShopBrowser";

/** Passes ?q= from the site search into the shop filter. */
export function ShopQuery() {
  const q = useSearchParams().get("q") ?? "";
  return <ShopBrowser key={q} initialQuery={q} />;
}
