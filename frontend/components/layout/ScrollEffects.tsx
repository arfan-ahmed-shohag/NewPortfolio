"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { wantsLessMotion } from "@/lib/device";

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
/** wait after a page appears before looking for what is below the fold */
const SETTLE_MS = 500;
/** how far below the screen an element gets ready (hidden) for its entrance */
const READY_PX = 400;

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
 * Site-wide scroll animations: content below the fold fades and rises as it scrolls into
 * view. Uses the Web Animations API, which leaves the markup alone: streamed <Suspense>
 * content may not be hydrated yet, and a changed attribute would not match.
 *
 * An element is only hidden once it comes near the screen, and only the observers' own
 * measurements are used: hiding everything up front meant measuring the whole page and a GPU
 * layer per element. If the visitor scrolls so fast that it is on screen before it was
 * hidden, it just stays visible, so nobody ever looks at an empty page.
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  // reveal on scroll
  useEffect(() => {
    if (wantsLessMotion()) return;

    // paused on the first keyframe until the element scrolls into view; once finished the
    // element is back on its own styles (hover effects etc.)
    const waiting = new Map<Element, Animation>();
    const animations = new Set<Animation>();

    const enter = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const animation = waiting.get(entry.target);
            enter.unobserve(entry.target);
            waiting.delete(entry.target);
            animation?.effect?.updateTiming({ delay: i * STAGGER_MS });
            animation?.play();
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const ready = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, boundingClientRect, rootBounds }) => {
          if (!isIntersecting) return;
          ready.unobserve(target);
          // already (partly) on screen: hiding it now would be a flash
          const fold = (rootBounds?.bottom ?? 0) - READY_PX;
          if (boundingClientRect.top < fold) return;
          const animation = target.animate(ENTRANCE, {
            duration: DURATION_MS,
            easing: EASING,
            fill: "backwards",
          });
          animation.pause();
          animation.onfinish = () => animations.delete(animation);
          animations.add(animation);
          waiting.set(target, animation);
          enter.observe(target);
        });
      },
      { rootMargin: `0px 0px ${READY_PX}px 0px` },
    );

    // wait so the new page is laid out, scrolled into place and <Suspense> content is shown
    const start = window.setTimeout(() => {
      const main = document.querySelector("main");
      if (main) findTargets(main).forEach((el) => ready.observe(el));
    }, SETTLE_MS);

    return () => {
      window.clearTimeout(start);
      ready.disconnect();
      enter.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
