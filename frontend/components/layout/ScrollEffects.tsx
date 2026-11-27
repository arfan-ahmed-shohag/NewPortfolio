"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** delay between items that appear together, and the length of the transition */
const STAGGER_MS = 110;
const DURATION_MS = 900;
/** wait after a page appears before hiding what is below the fold */
const SETTLE_MS = 500;

/**
 * What animates in: cards, section headings (with their badge and subtitle) and
 * anything marked `.reveal`. Nested matches are skipped so nothing animates twice.
 */
function findTargets(root: Element) {
  const found = new Set<HTMLElement>();
  root.querySelectorAll<HTMLElement>("section article, section .reveal").forEach((el) => {
    found.add(el);
  });
  root.querySelectorAll("section h2").forEach((heading) => {
    // article titles belong to their card
    if (heading.closest("article")) return;
    const block = [heading.previousElementSibling, heading, heading.nextElementSibling];
    block.forEach((el) => el instanceof HTMLElement && found.add(el));
  });

  const all = [...found];
  return all.filter((el) => !all.some((other) => other !== el && other.contains(el)));
}

/**
 * Site-wide scroll animations: content below the fold fades, rises and sharpens as it
 * scrolls into view.
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  // reveal on scroll
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hidden: HTMLElement[] = [];
    const timers: number[] = [];

    const reset = (el: HTMLElement) => {
      delete el.dataset.sr;
      el.style.transitionDelay = "";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            const delay = i * STAGGER_MS;
            observer.unobserve(el);
            el.style.transitionDelay = `${delay}ms`;
            el.dataset.sr = "shown";
            // hand the element back to its own styles (hover effects etc.)
            timers.push(window.setTimeout(() => reset(el), delay + DURATION_MS));
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const prepare = () => {
      const main = document.querySelector("main");
      if (!main) return;
      findTargets(main).forEach((el) => {
        // skip hidden routes and whatever is already on screen (no flashing)
        if (el.getClientRects().length === 0) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        el.dataset.sr = "hidden";
        hidden.push(el);
        observer.observe(el);
      });
    };

    // wait so the new page is laid out, scrolled into place and any <Suspense> content
    // is revealed and hydrated (touching it earlier causes a hydration mismatch)
    const start = window.setTimeout(prepare, SETTLE_MS);

    return () => {
      window.clearTimeout(start);
      timers.forEach(window.clearTimeout);
      observer.disconnect();
      hidden.forEach(reset);
    };
  }, [pathname]);

  return null;
}
