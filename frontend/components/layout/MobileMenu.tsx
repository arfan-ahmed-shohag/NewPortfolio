"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "@/data/site";
import useActiveSection from "./useActiveSection";

const ids = navLinks.map((l) => l.href.slice(1));

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-border"
      >
        <span
          className={`h-0.5 w-5 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          className={`h-0.5 w-5 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`h-0.5 w-5 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </button>

      {open && (
        <nav className="glass absolute inset-x-5 top-20 z-50 flex flex-col gap-1 rounded-2xl p-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between rounded-lg px-4 py-3 text-[15px] font-medium transition-colors hover:bg-accent/10 hover:text-accent ${
                active === link.href.slice(1) ? "text-accent" : "text-foreground"
              }`}
            >
              {link.label}
              {active === link.href.slice(1) && (
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              )}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
