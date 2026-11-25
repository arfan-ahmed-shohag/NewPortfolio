import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <Container className="flex h-20 items-center justify-between">
        <Logo />

        <NavLinks />

        <div className="flex items-center gap-3">
          <Button href="#contact" size="sm" className="hidden sm:inline-flex">
            Let&apos;s Talk
          </Button>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
