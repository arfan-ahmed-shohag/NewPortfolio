import { Suspense } from "react";
import Logo from "@/components/layout/Logo";
import NavLinks, { NavList } from "@/components/layout/NavLinks";
import UserMenu from "@/components/layout/UserMenu";

/** Sidebar from lg up, a bar on top below that. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border bg-surface/40 px-5 py-4 lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-8 lg:border-r lg:border-b-0 lg:py-6">
        <Logo />
        <div className="order-last w-full lg:order-none lg:flex-1">
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </div>
        <div className="ml-auto lg:ml-0">
          <Suspense fallback={<div className="skeleton h-10 w-10 lg:w-full" />}>
            <UserMenu />
          </Suspense>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-8 lg:px-10 lg:py-10">
        {children}
      </main>
    </div>
  );
}
