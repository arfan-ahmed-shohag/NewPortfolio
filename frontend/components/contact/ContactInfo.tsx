import type { IconType } from "react-icons";
import { FaEnvelope, FaLocationDot, FaPhone, FaWhatsapp } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";
import GlassCard from "@/components/ui/GlassCard";
import { socials } from "@/components/ui/socials";
import { site } from "@/data/site";

type InfoItem = { Icon: IconType; label: string; value: string; href?: string };

const items: InfoItem[] = [
  {
    Icon: FaEnvelope,
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
  },
  {
    Icon: FaPhone,
    label: "Phone",
    value: site.contact.phone,
    href: `tel:+880${site.contact.phone.slice(1)}`,
  },
  {
    Icon: FaWhatsapp,
    label: "WhatsApp",
    value: `+${site.contact.whatsapp}`,
    href: `https://wa.me/${site.contact.whatsapp}`,
  },
  { Icon: FaLocationDot, label: "Location", value: site.location },
];

export default function ContactInfo() {
  return (
    <GlassCard className="gap-7">
      <h2 className="relative font-serif text-[26px] italic leading-none text-accent">
        Contact details
      </h2>

      <ul className="relative flex flex-col gap-5">
        {items.map(({ Icon, label, value, href }) => (
          <li key={label} className="flex items-center gap-4">
            <ToolTile Icon={Icon} className="w-12 shrink-0" />
            <div className="flex min-w-0 flex-col">
              <span className="text-[13px] text-muted">{label}</span>
              {href ? (
                <a
                  href={href}
                  className="break-words text-[16px] text-foreground transition-colors hover:text-accent"
                >
                  {value}
                </a>
              ) : (
                <span className="text-[16px] text-foreground">{value}</span>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="relative flex flex-col gap-3 border-t border-foreground/10 pt-6">
        <span className="text-[13px] text-muted">Find me online</span>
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
    </GlassCard>
  );
}
