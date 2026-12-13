import Link from "next/link";
import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { socials } from "@/components/ui/socials";
import { navLinks, site } from "@/data/site";

const contactItems = [
  {
    Icon: FaEnvelope,
    label: site.contact.email,
    href: `mailto:${site.contact.email}`,
  },
  {
    Icon: FaPhone,
    label: site.contact.phone,
    // 01XXXXXXXXX -> +8801XXXXXXXXX
    href: `tel:+880${site.contact.phone.slice(1)}`,
  },
  { Icon: FaLocationDot, label: site.location },
] as const;

const columnTitle = "font-serif text-[22px] italic leading-none text-accent";

export default function Footer() {
  return (
    <footer className="relative border-t border-foreground/10">
      {/* thin mint line fading out on both sides */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent"
      />

      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:gap-10">
        {/* brand */}
        <div className="flex flex-col items-start gap-5">
          <Logo />
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            {site.name} &ndash; Full Stack Developer building fast, scalable web apps and
            polished business sites from Dhaka.
          </p>

          <ul className="flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface/50 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  <Icon aria-hidden className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* explore */}
        <nav aria-label="Footer" className="flex flex-col gap-5">
          <h3 className={columnTitle}>Explore</h3>
          <ul className="flex flex-col gap-3 text-[15px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* contact */}
        <div className="flex flex-col items-start gap-5 md:col-span-2 lg:col-span-1">
          <h3 className={columnTitle}>Get in touch</h3>
          <ul className="flex flex-col gap-3 text-[15px]">
            {contactItems.map(({ Icon, label, ...rest }) => (
              <li key={label} className="flex items-center gap-3 text-muted">
                <Icon aria-hidden className="size-3.5 shrink-0 text-accent" />
                {"href" in rest ? (
                  <a href={rest.href} className="transition-colors hover:text-accent">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
          <Button href={site.resume} variant="ghost" size="sm" arrow={false} download>
            Download CV
          </Button>
        </div>
      </Container>

      <div className="border-t border-foreground/10">
        {/* extra bottom room so the floating WhatsApp button never covers this text */}
        <Container className="flex flex-col items-center justify-between gap-2 pb-24 pt-6 text-[13px] text-muted sm:flex-row min-[1600px]:pb-6">
          <p>
            &copy; {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind CSS and a lot of care.</p>
        </Container>
      </div>
    </footer>
  );
}
