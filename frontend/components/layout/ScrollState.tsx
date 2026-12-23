"use client";

import { useEffect } from "react";

/** on <html> while the page scrolls, however it is scrolled (Lenis, touch, keyboard) */
const SCROLLING = "page-scrolling";

/** how long the page must be still before it counts as stopped: long enough that the lights do
 *  not go on and off between two turns of the wheel */
const STILL_MS = 300;

/**
 * Tells globals.css that the page is scrolling, which rests the decorative animations then.
 * Off screen they rest by themselves (`content-visibility`), so no script watches them:
 * doing that from here blocked a slow phone for over a second on every page.
 */
export default function ScrollState() {
  useEffect(() => {
    const { classList } = document.documentElement;
    let scrolling = false;
    let timer = 0;

    // must stay this small: reading scrollY (or any size) here would force a layout per event
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scrolling = false;
        classList.remove(SCROLLING);
      }, STILL_MS);
      if (scrolling) return;
      scrolling = true;
      classList.add(SCROLLING);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      classList.remove(SCROLLING);
    };
  }, []);

  return null;
}
