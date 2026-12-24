"use client";

import { useEffect } from "react";
import { createScrollWatch } from "@/lib/slowScroll";

/** on <html> while the page scrolls, however it is scrolled (Lenis, touch, keyboard) */
const SCROLLING = "page-scrolling";

/** how long the page must be still before it counts as stopped: long enough that the lights do
 *  not go on and off between two turns of the wheel */
const STILL_MS = 300;

/**
 * Tells globals.css that the page is scrolling, which rests the decorative animations then.
 * Off screen they rest by themselves (`content-visibility`), so no script watches them:
 * doing that from here blocked a slow phone for over a second on every page.
 * While it scrolls, lib/slowScroll checks whether a phone keeps up with the full look.
 */
export default function ScrollState() {
  useEffect(() => {
    const { classList } = document.documentElement;
    let scrolling = false;
    let timer = 0;
    const watch = createScrollWatch();

    // must stay this small: reading scrollY (or any size) here would force a layout per event
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scrolling = false;
        classList.remove(SCROLLING);
        watch.stop();
      }, STILL_MS);
      if (scrolling) return;
      scrolling = true;
      classList.add(SCROLLING);
      watch.start();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      classList.remove(SCROLLING);
      watch.stop();
    };
  }, []);

  return null;
}
