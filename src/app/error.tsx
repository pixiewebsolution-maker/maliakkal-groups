"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

/** Shown if part of a page fails, for example while the database is briefly unreachable. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-x flex min-h-[50vh] flex-col items-start justify-center py-20">
      <h1 className="display text-[clamp(2.6rem,6vw,4.6rem)] text-forest">Something went wrong</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-stone">
        This page couldn&apos;t load just now. Please try again in a moment. If it keeps happening, call or WhatsApp{" "}
        {site.phone}.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 rounded-full bg-forest px-6 py-3 font-semibold text-paper hover:bg-leaf"
      >
        Try again
      </button>
    </section>
  );
}
