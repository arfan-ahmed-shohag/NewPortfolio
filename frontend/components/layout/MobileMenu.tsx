"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/site";
import { isActiveRoute } from "./isActiveRoute";

const bar = "h-px w-5 bg-foreground transition-transform duration-200 motion-reduce:transition-none";

/** Two-line button and the list of pages that opens under the navbar (phones only). */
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
        className="-mr-2.5 flex size-11 flex-col items-center justify-center gap-[7px] rounded-lg focus-visible:outline-2 focus-visible:outline-accent"
      >
        <span className={`${bar} ${open ? "translate-y-1 rotate-45" : ""}`} />
        <span className={`${bar} ${open ? "-translate-y-1 -rotate-45" : ""}`} />
      </button>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        className={`absolute inset-x-0 top-full border-b border-border bg-background px-5 pb-4 transition-[opacity,visibility] duration-200 motion-reduce:transition-none ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="divide-y divide-border">
          {navLinks.map((link) => {
            const isActive = isActiveRoute(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block py-4 text-[17px] font-medium ${isActive ? "text-accent" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
