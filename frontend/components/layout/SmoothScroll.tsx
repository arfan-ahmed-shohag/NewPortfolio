"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import type { LenisOptions } from "lenis";

/**
 * Lenis smooth scrolling for the whole page (mouse wheel / trackpad only, see below).
 * Lenis turns itself off for reduced motion. Page switches
 * are synced in PageTransition (lock / reset / unlock).
 */
const options: LenisOptions = {
  // higher = snappier, lower = floatier
  lerp: 0.1,
  // in-page #links glide too (they respect scroll-margin-top, e.g. scroll-mt-20)
  anchors: true,
  // a link click stops the glide so it cannot drag the next page
  stopInertiaOnNavigate: true,
  // screenshot windows that are scrolled by hand keep their own scrolling
  prevent: (node) => node.classList.contains("shot-window"),
};

/** back / forward: stop any glide so the restored position is kept */
function SyncHistory() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const onPopState = () => lenis.reset();
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [lenis]);

  return null;
}

/**
 * Mouse / trackpad only. On phones and tablets Lenis would not smooth touch anyway, but
 * it still listens to every touch non-passively and runs JS on every scroll event, so
 * the browser has to wait for the main thread before it can scroll: that made mobile
 * scrolling lag. Touch devices keep the phone's own (already smooth) scrolling.
 */
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(FINE_POINTER);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function SmoothScroll() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(FINE_POINTER).matches,
    () => false,
  );
  if (!enabled) return null;

  return (
    <ReactLenis root options={options}>
      <SyncHistory />
    </ReactLenis>
  );
}
