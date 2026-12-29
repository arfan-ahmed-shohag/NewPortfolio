import Link from "next/link";
import Logo from "@/components/layout/Logo";
import Container from "@/components/ui/Container";
import { socials } from "@/components/ui/socials";
import { navLinks, site } from "@/data/site";

const link = "text-muted transition-colors duration-200 hover:text-accent";

type FooterLink = { label: string; href: string };

const contactLinks: FooterLink[] = [
  { label: site.contact.email, href: `mailto:${site.contact.email}` },
  // 01XXXXXXXXX -> +8801XXXXXXXXX
  { label: site.contact.phone, href: `tel:+880${site.contact.phone.slice(1)}` },
];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[15px] font-semibold">{title}</h2>
      <ul className="flex flex-col gap-2.5 text-[15px]">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
        <div className="flex flex-col items-start gap-4">
          <Logo />
          <p className="max-w-xs text-[15px] leading-relaxed text-muted">
            {site.title} from {site.location}.
          </p>
        </div>

        <Column title="Pages">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className={link}>
                {label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Contact">
          {contactLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={link}>
                {label}
              </a>
            </li>
          ))}
        </Column>

        <Column title="Elsewhere">
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                {label}
              </a>
            </li>
          ))}
        </Column>
      </Container>

      <Container className="pb-8 text-[13px] text-muted">
        &copy; {site.copyrightYear} {site.name}. All rights reserved.
      </Container>
    </footer>
  );
}
