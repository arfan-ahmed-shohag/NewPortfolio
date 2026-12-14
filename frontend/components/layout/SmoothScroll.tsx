"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import type { LenisOptions } from "lenis";
import { setLenis } from "@/lib/smoothScroll";
import { anchorGlide, createWheelGlide } from "@/lib/wheelGlide";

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
  // in-page #links glide too (they respect scroll-margin-top, e.g. scroll-mt-20)
  anchors: anchorGlide,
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

/**
 * Lenis moves the page from JS, so a very slow computer drops scroll frames that the
 * browser's own scrolling would not. `onSlow` runs when more than half of the last
 * SAMPLE_FRAMES came in below 25 frames a second. Keep it that strict: a computer that is
 * only busy for a moment must not change from gliding to jumping in the middle of a visit.
 */
const SLOW_FRAME_MS = 40;
/** a longer gap is a new glide, not a slow frame */
const NEW_GLIDE_MS = 250;
const SAMPLE_FRAMES = 120;

function watchFrames(lenis: Lenis, onSlow: () => void) {
  let last = 0;
  let frames = 0;
  let slow = 0;
  lenis.on("scroll", () => {
    const now = performance.now();
    const gap = now - last;
    last = now;
    if (gap > NEW_GLIDE_MS) return;
    frames += 1;
    if (gap > SLOW_FRAME_MS) slow += 1;
    if (frames < SAMPLE_FRAMES) return;
    if (slow > SAMPLE_FRAMES / 2) setTimeout(onSlow); // not from inside its own event
    frames = 0;
    slow = 0;
  });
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
    // from here on the browser scrolls by itself
    const stop = () => {
      lenis?.destroy();
      lenis = undefined;
      setLenis(undefined);
    };
    const cancelIdle = whenIdle(() => {
      import("lenis").then(({ default: LenisClass }) => {
        if (cancelled) return;
        const glide = createWheelGlide();
        const created = new LenisClass({
          ...options,
          virtualScroll: (data) => {
            glide(created, data);
            return true;
          },
        });
        lenis = created;
        setLenis(created);
        watchFrames(created, stop);
      });
    });

    // back / forward: stop any glide so the restored position is kept
    const onPopState = () => lenis?.reset();
    window.addEventListener("popstate", onPopState);

    return () => {
      cancelled = true;
      cancelIdle();
      window.removeEventListener("popstate", onPopState);
      stop();
    };
  }, []);

  return null;
}
