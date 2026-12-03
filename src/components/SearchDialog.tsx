"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { search } from "@/lib/search-index";

const suggestions = ["Water Filter Plant", "Donate", "Vitamins", "Downloads", "Careers", "Track order"];

/** Site-wide search: a button that opens a search window (also Ctrl/⌘ + K). */
export function SearchButton({ className = "", iconClass = "h-4 w-4" }: { className?: string; iconClass?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Search the site" className={className}>
        <Search className={iconClass} aria-hidden />
      </button>
      {open ? <SearchDialog onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const results = useMemo(() => search(q), [q]);

  useEffect(() => {
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  function go(href: string) {
    onClose();
    if (href.startsWith("/assets/") || href.startsWith("http")) window.open(href, "_blank", "noopener,noreferrer");
    else router.push(href);
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      className="fixed inset-0 z-[80] flex items-start justify-center bg-forest-2/60 px-4 pt-[10vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={onKey}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-[1.5rem] bg-paper-2 text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.5)]">
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search className="h-5 w-5 shrink-0 text-stone" aria-hidden />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            placeholder="Search pages, products, documents and answers"
            aria-label="Search"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-stone/70"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-stone hover:bg-forest/8">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!q ? (
            <div className="p-4">
              <p className="text-sm text-stone">Try</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQ(s)}
                    className="rounded-full border border-forest/15 bg-paper px-3.5 py-1.5 text-sm font-semibold text-forest hover:border-leaf"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length ? (
            <ul id="search-results" role="listbox" aria-label="Results">
              {results.map((r, i) => (
                <li key={`${r.href}-${r.title}`} id={`sr-${i}`} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r.href)}
                    className={`flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left ${i === active ? "bg-water" : ""}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-forest">{r.title}</span>
                      <span className="mt-0.5 line-clamp-1 block text-sm text-stone">{r.text}</span>
                    </span>
                    <span className="mt-0.5 shrink-0 rounded-full bg-paper px-2.5 py-0.5 text-xs font-semibold text-stone">{r.kind}</span>
                    {r.href.startsWith("/assets/") || r.href.startsWith("http") ? (
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-stone" aria-hidden />
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-5 text-stone" role="status">
              No results for “{q}”. Try a shorter word, or ask us on WhatsApp.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
