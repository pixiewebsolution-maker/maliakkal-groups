"use client";

import { useEffect, useId, useSyncExternalStore } from "react";
import { Languages } from "lucide-react";

/** The ten languages the old site offered, labelled in their own scripts. */
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
  { code: "bn", label: "বাংলা" },
  { code: "ta", label: "தமிழ்" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ml", label: "മലയാളം" },
  { code: "te", label: "తెలుగు" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
] as const;

const COOKIE = "googtrans";

function readLang(): string {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z-]+)/);
  return m ? m[1] : "en";
}

function setCookie(value: string | null) {
  const host = window.location.hostname;
  const domains = ["", host, host.startsWith("www.") ? host.slice(3) : `.${host}`];
  for (const d of domains) {
    const domain = d ? `;domain=${d}` : "";
    document.cookie = value
      ? `${COOKIE}=${value};path=/${domain}`
      : `${COOKIE}=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
  }
}

// Google Translate rewrites text nodes, which can make React throw when it later
// removes or moves a node. These guards make those calls safe while translated.
function guardDom() {
  const w = window as unknown as { __mgDomGuard?: boolean };
  if (w.__mgDomGuard) return;
  w.__mgDomGuard = true;
  const remove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return remove.call(this, child) as T;
  };
  const insert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insert.call(this, node, ref) as T;
  };
}

function loadGoogleTranslate() {
  if (document.getElementById("google-translate-script")) return;
  guardDom();
  const holder = document.createElement("div");
  holder.id = "google_translate_element";
  holder.hidden = true;
  document.body.appendChild(holder);
  const w = window as unknown as {
    googleTranslateElementInit?: () => void;
    google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } };
  };
  w.googleTranslateElementInit = () => {
    new w.google!.translate.TranslateElement(
      { pageLanguage: "en", includedLanguages: LANGUAGES.map((l) => l.code).join(","), autoDisplay: false },
      "google_translate_element",
    );
  };
  const s = document.createElement("script");
  s.id = "google-translate-script";
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

const subscribe = () => () => {};

/** Compact language menu. Pick a language and the page reloads translated. */
export function LanguageSwitcher({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const id = useId();
  const lang = useSyncExternalStore(subscribe, readLang, () => "en");

  useEffect(() => {
    if (lang !== "en") loadGoogleTranslate();
  }, [lang]);

  function change(code: string) {
    setCookie(code === "en" ? null : `/en/${code}`);
    window.location.reload();
  }

  const colours =
    tone === "light"
      ? "text-paper/85 hover:text-lime [&>option]:text-ink"
      : "text-forest hover:text-leaf [&>option]:text-ink";

  return (
    <span className={`relative items-center gap-1.5 ${className || "inline-flex"}`} translate="no">
      <Languages className={`h-3.5 w-3.5 shrink-0 ${tone === "light" ? "text-paper/85" : "text-forest"}`} aria-hidden />
      <label htmlFor={id} className="sr-only">
        Language
      </label>
      <select
        id={id}
        value={lang}
        onChange={(e) => change(e.target.value)}
        className={`notranslate cursor-pointer appearance-none bg-transparent pr-1 text-sm focus-visible:outline-2 ${colours}`}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </span>
  );
}
