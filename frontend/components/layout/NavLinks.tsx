"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/site";
import { isActiveRoute } from "./isActiveRoute";

const navClass = "hidden items-center gap-8 text-[15px] font-medium lg:flex";

/** Desktop navigation. The active page is underlined. */
export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className={navClass}>
      {navLinks.map((link) => {
        const isActive = isActiveRoute(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`border-b py-1 transition-colors duration-200 hover:text-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft ${
              isActive ? "border-accent-soft" : "border-transparent"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Same links, no active state: shown while the pathname is resolving. */
export function NavLinksFallback() {
  return (
    <nav aria-label="Primary" className={navClass}>
      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} className="border-b border-transparent py-1">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
