"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { whenIdle } from "@/lib/whenIdle";

/**
 * Sections below the fold are not laid out while a page loads (`.section-y` in globals.css),
 * so its top shows up sooner. This lays them out afterwards, one at a time whenever the
 * browser is idle: by the time the visitor scrolls they are ready and the page has its real
 * height.
 */
export default function SectionWarmup() {
  const pathname = usePathname();

  useEffect(() => {
    let cancel = () => {};
    const next = () => {
      const section = document.querySelector<HTMLElement>("main .section-y:not([data-ready])");
      if (!section) return;
      // not in the middle of a scroll: that is when a pause would be seen
      if (!document.documentElement.classList.contains("page-scrolling")) {
        section.dataset.ready = "";
      }
      cancel = whenIdle(next, 1000);
    };
    // the page itself first: its own scripts and images
    const timer = window.setTimeout(next, 600);
    return () => {
      window.clearTimeout(timer);
      cancel();
    };
  }, [pathname]);

  return null;
}
