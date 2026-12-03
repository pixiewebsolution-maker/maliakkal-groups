"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Heart, Menu, Phone, ShoppingBag, UserRound, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SearchButton } from "./SearchDialog";
import { useShop } from "@/lib/store";
import { moreNav, nav, site } from "@/lib/site";

const moreLinks = moreNav.flatMap((g) => g.links);

function Count({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="absolute -top-1 -right-1 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-saffron px-1 text-[0.68rem] leading-none font-bold text-white">
      {n > 99 ? "99+" : n}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { cart, wishlist } = useShop();
  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);
  const hovering = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Open on mouse hover; a short delay on leave lets the pointer cross the gap.
  const onMoreEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = true;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMoreOpen(true);
  };
  const onMoreLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = false;
    closeTimer.current = setTimeout(() => setMoreOpen(false), 180);
  };

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the More menu on outside click or Escape.
  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (href.includes("#")) return false;
    return pathname === path || pathname.startsWith(path + "/");
  };
  const moreActive = moreLinks.some((l) => !l.href.includes("#") && pathname === l.href);

  return (
    <>
      <div className="bg-forest text-paper/85">
        <div className="container-x flex h-10 items-center justify-between gap-4 text-sm">
          <p className="hidden md:block">Open Monday to Saturday, 8 AM to 8 PM</p>
          <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-lime">
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="hidden hover:text-lime xl:inline">
              {site.email}
            </a>
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <span className="hidden items-center gap-4 lg:inline-flex">
              <SearchButton className="hover:text-lime" iconClass="h-4 w-4" />
              <Link href="/wishlist" aria-label={`Wishlist, ${wishlist.length} saved`} className="relative hover:text-lime">
                <Heart className="h-4 w-4" aria-hidden />
                <Count n={wishlist.length} />
              </Link>
              <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative hover:text-lime">
                <ShoppingBag className="h-4 w-4" aria-hidden />
                <Count n={cartCount} />
              </Link>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <UserRound className="h-3.5 w-3.5" aria-hidden />
              <Link href="/login" className="hover:text-lime">
                Log in
              </Link>
              <span aria-hidden className="text-paper/40">|</span>
              <Link href="/register" className="hover:text-lime">
                Register
              </Link>
            </span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled ? "border-line/70 bg-paper/95 shadow-[0_10px_30px_-18px_rgb(19_58_42/0.35)]" : "border-transparent bg-paper/80"
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`rounded-full px-2.5 py-2 text-[0.98rem] font-medium transition-colors xl:px-4 ${
                      isActive(item.href) ? "bg-forest text-paper" : "text-forest hover:bg-forest/8"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li ref={moreRef} className="relative" onPointerEnter={onMoreEnter} onPointerLeave={onMoreLeave}>
                <button
                  type="button"
                  onClick={() => setMoreOpen((o) => (hovering.current ? true : !o))}
                  aria-expanded={moreOpen}
                  aria-controls="more-menu"
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[0.98rem] font-medium transition-colors xl:px-4 ${
                    moreActive ? "bg-forest text-paper" : "text-forest hover:bg-forest/8"
                  }`}
                >
                  More
                  <ChevronDown className={`h-4 w-4 transition-transform ${moreOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                <div
                  id="more-menu"
                  className={`absolute top-full right-0 mt-3 w-[34rem] origin-top-right before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-[''] rounded-[1.5rem] border border-line bg-paper-2 p-6 shadow-[0_24px_60px_-20px_rgb(19_58_42/0.35)] transition-[opacity,transform,visibility] duration-200 ease-out ${
                    moreOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-[0.98] opacity-0"
                  }`}
                >
                  <div className="grid grid-cols-2 gap-6">
                    {moreNav.map((group) => (
                      <div key={group.title}>
                        <p className="display text-lg text-leaf">{group.title}</p>
                        <ul className="mt-2 space-y-0.5">
                          {group.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={() => setMoreOpen(false)}
                                aria-current={pathname === l.href ? "page" : undefined}
                                className={`-mx-3 block rounded-xl px-3 py-2 font-medium transition-colors hover:bg-water ${
                                  pathname === l.href ? "text-leaf" : "text-forest"
                                }`}
                              >
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/donate"
              className="hidden rounded-full bg-saffron px-5 py-2.5 text-[0.98rem] font-semibold text-white transition-colors hover:bg-saffron-2 sm:inline-flex"
            >
              Donate
            </Link>
            <SearchButton
              className="grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-forest/8 lg:hidden"
              iconClass="h-5 w-5"
            />
            <Link
              href="/cart"
              aria-label={`Cart, ${cartCount} items`}
              className="relative grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-forest/8 lg:hidden"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden />
              <Count n={cartCount} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-forest text-paper lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] overflow-y-auto bg-forest text-paper transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="container-x sticky top-0 flex h-[4.5rem] items-center justify-between bg-forest">
          <Logo tone="light" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-11 w-11 place-items-center rounded-full bg-paper text-forest"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile" className="container-x mt-6 pb-12">
          <ul className="space-y-0.5">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/donate", label: "Donate" }].map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                className={`transition-[opacity,transform] duration-500 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`display block py-1.5 text-[2.6rem] ${
                    item.href === "/donate"
                      ? "text-saffron"
                      : isActive(item.href) || (item.href === "/" && pathname === "/")
                        ? "text-lime"
                        : "text-paper"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-8 border-t border-paper/15 pt-8 sm:grid-cols-2">
            {moreNav.map((group) => (
              <div key={group.title}>
                <p className="display text-lg text-lime">{group.title}</p>
                <ul className="mt-2 space-y-1">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setOpen(false)} className="block py-1 text-lg text-paper/85 hover:text-lime">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper/15 pt-8 text-lg">
            <Link href="/wishlist" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-paper/85 hover:text-lime">
              <Heart className="h-5 w-5" aria-hidden /> Wishlist{wishlist.length ? ` (${wishlist.length})` : ""}
            </Link>
            <Link href="/cart" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-paper/85 hover:text-lime">
              <ShoppingBag className="h-5 w-5" aria-hidden /> Cart{cartCount ? ` (${cartCount})` : ""}
            </Link>
            <Link href="/track-order" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-paper/85 hover:text-lime">
              Track order
            </Link>
          </div>
          <div className="mt-6 text-lg">
            <LanguageSwitcher />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login" onClick={() => setOpen(false)} className="rounded-full bg-paper px-6 py-3 font-semibold text-forest">
              Log in
            </Link>
            <Link href="/register" onClick={() => setOpen(false)} className="rounded-full border-2 border-paper/40 px-6 py-3 font-semibold text-paper">
              Register
            </Link>
          </div>

          <div className="mt-8 space-y-1 text-paper/75">
            <a href={site.phoneHref} className="block">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="block">{site.email}</a>
          </div>
        </nav>
      </div>
    </>
  );
}
