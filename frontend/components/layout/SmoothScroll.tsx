"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import type { LenisOptions } from "lenis";
import { setLenis } from "@/lib/smoothScroll";

/**
 * Lenis smooth scrolling for mouse wheel / trackpad. Lenis turns itself off for reduced
 * motion. Page switches are synced in PageTransition (lock / reset / unlock).
 *
 * Mouse / trackpad only: on phones and tablets Lenis would not smooth touch anyway, but
 * it listens to every touch non-passively and runs JS on every scroll event, so the
 * browser has to wait for the main thread before it can scroll (mobile lag). Touch
 * devices keep the phone's own scrolling and never download Lenis. On mouse devices it
 * is loaded once the browser is idle, so it adds nothing to the first load.
 */
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const options: LenisOptions = {
  autoRaf: true,
  // higher = snappier, lower = floatier
  // a touch silkier than the default 0.1: each notch glides a little longer
  lerp: 0.085,
  // in-page #links glide too (they respect scroll-margin-top, e.g. scroll-mt-20)
  anchors: true,
  // a link click stops the glide so it cannot drag the next page
  stopInertiaOnNavigate: true,
  // only a screenshot window that really scrolls by hand keeps its own wheel. Card
  // screenshots only glide on hover: skipping them let the browser jump the page
  // natively while Lenis glided it everywhere else (the jerk over project cards)
  prevent: (node) => node.classList.contains("shot-window") && canScrollByHand(node),
};

function canScrollByHand(node: HTMLElement) {
  if (node.scrollHeight <= node.clientHeight) return false;
  const { overflowY } = getComputedStyle(node);
  return overflowY === "auto" || overflowY === "scroll";
}

/** run when the browser has nothing else to do (Safari < 18 has no requestIdleCallback) */
function whenIdle(task: () => void) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(task, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(task, 300);
  return () => clearTimeout(id);
}

export default function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return;

    let lenis: Lenis | undefined;
    let cancelled = false;
    const cancelIdle = whenIdle(() => {
      import("lenis").then(({ default: LenisClass }) => {
        if (cancelled) return;
        lenis = new LenisClass(options);
        setLenis(lenis);
      });
    });

    // back / forward: stop any glide so the restored position is kept
    const onPopState = () => lenis?.reset();
    window.addEventListener("popstate", onPopState);

    return () => {
      cancelled = true;
      cancelIdle();
      window.removeEventListener("popstate", onPopState);
      lenis?.destroy();
      setLenis(undefined);
    };
  }, []);

  return null;
}
