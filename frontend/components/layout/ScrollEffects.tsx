"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** delay between items that appear together, and the length of the transition */
const STAGGER_MS = 110;
const DURATION_MS = 900;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
/**
 * from waiting below the fold to in place. Only opacity / translate / scale, which the
 * GPU animates off the main thread; a blur() here made scrolling stutter.
 */
const ENTRANCE: Keyframe[] = [
  { opacity: 0, translate: "0 48px", scale: "0.96" },
  { opacity: 1, translate: "0 0", scale: "1" },
];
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
 * scrolls into view. Uses the Web Animations API, which leaves the markup alone: streamed
 * <Suspense> content may not be hydrated yet, and a changed attribute would not match.
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  // reveal on scroll
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // paused on the first keyframe until the element scrolls into view; once finished the
    // element is back on its own styles (hover effects etc.)
    const waiting = new Map<Element, Animation>();
    const animations: Animation[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const animation = waiting.get(entry.target);
            observer.unobserve(entry.target);
            waiting.delete(entry.target);
            animation?.effect?.updateTiming({ delay: i * STAGGER_MS });
            animation?.play();
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const prepare = () => {
      const main = document.querySelector("main");
      if (!main) return;
      // read every position first, then start the animations: mixing the two made the
      // browser redo style and layout once per element (a long task on phones)
      const fold = window.innerHeight * 0.92;
      const below = findTargets(main).filter((el) => {
        // skip hidden routes and whatever is already on screen (no flashing)
        const rect = el.getBoundingClientRect();
        return (rect.width > 0 || rect.height > 0) && rect.top >= fold;
      });
      below.forEach((el) => {
        const animation = el.animate(ENTRANCE, {
          duration: DURATION_MS,
          easing: EASING,
          fill: "backwards",
        });
        animation.pause();
        animations.push(animation);
        waiting.set(el, animation);
        observer.observe(el);
      });
    };

    // wait so the new page is laid out, scrolled into place and <Suspense> content is shown
    const start = window.setTimeout(prepare, SETTLE_MS);

    return () => {
      window.clearTimeout(start);
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
