"use client";

import { useEffect, useState } from "react";

/** Fixed header that gains a blurred background once the page is scrolled. */
export default function NavbarShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-foreground/10 bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      {children}
    </header>
  );
}
