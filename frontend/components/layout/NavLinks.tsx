"use client";

import Link from "next/link";
import { navLinks } from "@/data/site";
import useActiveSection from "./useActiveSection";

const ids = navLinks.map((l) => l.href.slice(1));

export default function NavLinks() {
  const active = useActiveSection(ids);

  return (
    <nav aria-label="Primary" className="hidden items-center gap-9 text-[15px] font-medium md:flex">
      {navLinks.map((link) => {
        const isActive = active === link.href.slice(1);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "true" : undefined}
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
