import Button from "@/components/ui/Button";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <NavLinks />

        <div className="flex items-center gap-3">
          <Button href="#contact" size="sm" className="hidden sm:inline-flex">
            Let&apos;s Talk
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
