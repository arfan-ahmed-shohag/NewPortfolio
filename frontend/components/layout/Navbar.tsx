import { Suspense } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { whatsappUrl } from "@/data/site";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavbarShell from "./NavbarShell";
import NavLinks, { NavLinksFallback } from "./NavLinks";

export default function Navbar() {
  return (
    <NavbarShell>
      <Container className="flex h-20 items-center justify-between">
        <Logo />

        <Suspense fallback={<NavLinksFallback />}>
          <NavLinks />
        </Suspense>

        <div className="flex items-center gap-3">
          <Button href={whatsappUrl} size="sm" className="max-sm:px-3 max-sm:text-[13px]">
            Let&apos;s Talk
          </Button>
          <Suspense fallback={null}>
            <MobileMenu />
          </Suspense>
        </div>
      </Container>
    </NavbarShell>
  );
}
