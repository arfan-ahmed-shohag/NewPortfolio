"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fixed header that gains a background once the page is scrolled.
 * Watches a 12px marker at the top of the page with an IntersectionObserver instead of
 * a scroll listener: reading scrollY on every scroll event forced a style/layout update
 * each time, which made scrolling stutter on phones.
 * No backdrop blur: it switched on with the first scroll and froze the page there for up to
 * a second on a laptop GPU, so the background is almost opaque instead.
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
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ${
          scrolled
            ? "border-b border-foreground/10 bg-background/95"
            : "border-b border-transparent"
        }`}
      >
        {children}
      </header>
    </>
  );
}
