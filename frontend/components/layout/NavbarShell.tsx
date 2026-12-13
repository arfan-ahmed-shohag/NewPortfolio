"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fixed header that gains a background once the page is scrolled.
 * Watches a 12px marker at the top of the page with an IntersectionObserver instead of
 * a scroll listener: reading scrollY on every scroll event forced a style/layout update
 * each time, which made scrolling stutter on phones.
 * The blur is desktop only: a blurred fixed bar is costly for phone GPUs while scrolling,
 * so phones get a more opaque background instead.
 */
export default function NavbarShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marker.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={marker} aria-hidden className="pointer-events-none absolute left-0 top-0 h-3 w-px" />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? "border-b border-foreground/10 bg-background/95 md:bg-background/75 md:backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        {children}
      </header>
    </>
  );
}
