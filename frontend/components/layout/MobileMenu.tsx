"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaArrowRight } from "react-icons/fa6";
import { navLinks } from "@/data/site";
import { isActiveRoute } from "./isActiveRoute";

const easing = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // close with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className={`flex size-10 flex-col items-center justify-center gap-1.5 rounded-lg border transition-colors ${easing} ${
          open ? "border-accent/60 bg-accent/10" : "border-border"
        }`}
      >
        <span
          className={`h-0.5 w-5 rounded-full bg-foreground transition-transform ${easing} ${open ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          className={`h-0.5 w-5 rounded-full bg-foreground transition-[opacity,transform] ${easing} ${open ? "scale-x-0 opacity-0" : ""}`}
        />
        <span
          className={`h-0.5 w-5 rounded-full bg-foreground transition-transform ${easing} ${open ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      {/* dims and blurs the page; tapping it closes the menu */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`absolute inset-x-0 top-20 h-[calc(100svh-5rem)] bg-background/80 transition-[opacity,visibility] ${easing} ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* always rendered so it can animate both in and out; solid so text stays readable */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        className={`absolute inset-x-5 top-[76px] z-50 flex origin-top-right flex-col gap-1.5 rounded-2xl border border-accent/30 bg-surface p-3 shadow-[0_24px_60px_-12px_var(--background),0_0_40px_-16px_var(--accent)] transition-[opacity,transform,visibility] ${easing} ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-4 scale-95 opacity-0"
        }`}
      >
        {navLinks.map((link, i) => {
          const isActive = isActiveRoute(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={isActive ? "page" : undefined}
              // links slide in one after another; they leave together
              style={{ transitionDelay: open ? `${90 + i * 60}ms` : "0ms" }}
              className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-[16px] font-semibold transition-[opacity,transform,background-color,border-color,color] ${easing} ${
                isActive
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-transparent text-foreground hover:bg-accent/10 hover:text-accent"
              } ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}
            >
              {link.label}
              {isActive ? (
                <span aria-hidden className="size-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
              ) : (
                <FaArrowRight aria-hidden className="size-3 text-muted" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
