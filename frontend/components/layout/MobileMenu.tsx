"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { navLinks, whatsappUrl } from "@/data/site";
import { isActiveRoute } from "./isActiveRoute";

const bar = "h-px w-5 bg-background transition-transform duration-200 motion-reduce:transition-none";

/** Two-line button and the list of pages that opens under the navbar (phones and tablets). */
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
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 flex-col items-center justify-center gap-[7px] rounded-full focus-visible:outline-2 focus-visible:outline-accent-soft"
      >
        <span className={`${bar} ${open ? "translate-y-1 rotate-45" : ""}`} />
        <span className={`${bar} ${open ? "-translate-y-1 -rotate-45" : ""}`} />
      </button>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        className={`absolute inset-x-0 bar-shadow top-full mt-2 rounded-3xl bg-accent-deep px-6 pb-6 pt-2 transition-[opacity,visibility] duration-200 motion-reduce:transition-none ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="divide-y divide-background/20">
          {navLinks.map((link) => {
            const isActive = isActiveRoute(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block py-4 text-[17px] font-medium ${isActive ? "text-accent-soft" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <span className="block pt-3 sm:hidden">
          <Button href={whatsappUrl} variant="light" className="w-full">
            Let&apos;s talk
          </Button>
        </span>
      </nav>
    </div>
  );
}
