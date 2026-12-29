import { Suspense } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { whatsappUrl } from "@/data/site";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks, { NavLinksFallback } from "./NavLinks";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-18 items-center justify-between">
        <Logo />

        <Suspense fallback={<NavLinksFallback />}>
          <NavLinks />
        </Suspense>

        <div className="flex items-center gap-2">
          <Button href={whatsappUrl} size="sm">
            Let&apos;s talk
          </Button>
          <Suspense fallback={null}>
            <MobileMenu />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}
