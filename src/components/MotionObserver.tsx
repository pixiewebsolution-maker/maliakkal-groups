"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-reveal-stagger]";
const EASE = "cubic-bezier(0.2, 0.7, 0.1, 1)";

/**
 * Fades [data-reveal] elements (and the children of [data-reveal-stagger])
 * in as they scroll into view. CSS in globals.css hides them first.
 *
 * It uses the Web Animations API instead of adding classes or attributes, so
 * it never touches markup React is still hydrating.
 */
export function MotionObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();

    const play = (el: Element, delay: number) => {
      const zoom = el.getAttribute("data-reveal") === "zoom";
      el.animate(
        [
          { opacity: 0, transform: zoom ? "scale(0.96)" : "translateY(26px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 850, delay, easing: EASE, fill: "forwards" },
      );
    };

    const reveal = (els: Element[]) => {
      // Elements arriving together follow one another in page order.
      let step = 0;
      for (const el of els) {
        if (seen.has(el)) continue;
        seen.add(el);
        io.unobserve(el);
        const base = Math.min(step, 4) * 100;
        step++;
        if (el.hasAttribute("data-reveal-stagger")) {
          Array.from(el.children).forEach((child, i) => play(child, base + Math.min(i, 6) * 90));
        } else {
          play(el, base);
        }
      }
    };

    const io = new IntersectionObserver(
      (entries) => reveal(entries.filter((e) => e.isIntersecting).map((e) => e.target)),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    // Only top-level reveal blocks animate; anything nested comes along.
    const pending = () =>
      Array.from(document.querySelectorAll(SELECTOR)).filter(
        (el) => !seen.has(el) && !el.parentElement?.closest(SELECTOR),
      );

    // Fast scrolls and jumps to #anchors can skip past elements without the
    // observer firing, so also reveal anything already above the fold line.
    const catchUp = () => {
      const line = window.innerHeight * 0.92;
      reveal(pending().filter((el) => el.getBoundingClientRect().top < line));
    };

    const scan = () => {
      pending().forEach((el) => io.observe(el));
      catchUp();
    };
    scan();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        catchUp();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
