"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/site";
import { isActiveRoute } from "./isActiveRoute";

/** Desktop navigation. The active page gets mint text and a small dot underneath. */
export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-9 text-[15px] font-medium md:flex">
      {navLinks.map((link) => {
        const isActive = isActiveRoute(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative py-1 transition-colors duration-300 hover:text-accent ${
              isActive ? "text-accent" : "text-foreground/90"
            }`}
          >
            {link.label}
            <span
              aria-hidden
              className={`absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent transition-all duration-300 ${
                isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
}

/** Same links, no active state: shown while the pathname is resolving. */
export function NavLinksFallback() {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-9 text-[15px] font-medium md:flex">
      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} className="py-1 text-foreground/90">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
