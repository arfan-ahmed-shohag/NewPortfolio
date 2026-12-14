import Link from "next/link";
import { Suspense } from "react";
import Logo from "@/components/layout/Logo";
import NavLinks, { NavList } from "@/components/layout/NavLinks";
import UserMenu from "@/components/layout/UserMenu";

/** Sidebar from lg up, a bar on top below that. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative isolate min-h-dvh lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      <div aria-hidden className="brand-glow fixed inset-0 -z-10" />
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-border bg-surface/60 px-5 py-4 lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-8 lg:border-r lg:border-b-0 lg:px-4 lg:pt-6">
        <Link
          href="/"
          aria-label="Dashboard home"
          className="rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:px-2"
        >
          <Logo />
        </Link>
        <div className="order-last w-full lg:order-none lg:flex-1">
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </div>
        <Suspense
          fallback={<div className="skeleton h-11 w-12 lg:h-[134px] lg:w-full" />}
        >
          <UserMenu />
        </Suspense>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-8 lg:px-10 lg:py-10">
        {children}
      </main>
    </div>
  );
}
