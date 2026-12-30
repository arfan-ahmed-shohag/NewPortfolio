import { Suspense } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { whatsappUrl } from "@/data/site";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks, { NavLinksFallback } from "./NavLinks";

/** Deep teal rounded bar that floats over the page. */
export default function Navbar() {
  return (
    // the space around the bar lets clicks through to the page
    <header className="pointer-events-none sticky top-0 z-40 pt-3 md:pt-4">
      <Container>
        <div className="bar-shadow pointer-events-auto relative flex h-15 items-center justify-between rounded-full bg-accent-deep pl-5 pr-2.5 text-background md:pl-6">
          <Logo onDark />

          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>

          <div className="flex items-center gap-2">
            {/* phones have it inside the menu */}
            <span className="hidden sm:block">
              <Button href={whatsappUrl} variant="light" size="sm">
                Let&apos;s talk
              </Button>
            </span>
            <Suspense fallback={null}>
              <MobileMenu />
            </Suspense>
          </div>
        </div>
      </Container>
    </header>
  );
}
