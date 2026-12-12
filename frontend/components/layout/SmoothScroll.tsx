"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import type { LenisOptions } from "lenis";

/**
 * Lenis smooth scrolling for the whole page (mouse wheel / trackpad; touch keeps the
 * phone's own scrolling). Lenis turns itself off for reduced motion. Page switches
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

export default function SmoothScroll() {
  return (
    <ReactLenis root options={options}>
      <SyncHistory />
    </ReactLenis>
  );
}
