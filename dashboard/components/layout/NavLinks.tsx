"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaFolderOpen, FaTags } from "react-icons/fa6";

const links = [
  { href: "/projects", label: "Projects", icon: FaFolderOpen },
  { href: "/categories", label: "Categories", icon: FaTags },
];

/** The links with the current page marked. The address is only known per request. */
export default function NavLinks() {
  return <NavList pathname={usePathname()} />;
}

/** Without `pathname`: what shows until the current page is known. */
export function NavList({ pathname = "" }: { pathname?: string }) {
  return (
    <nav aria-label="Main">
      <ul className="flex gap-1 lg:flex-col">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                  active
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:bg-accent/5 hover:text-foreground"
                }`}
              >
                <Icon aria-hidden className="size-4" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
