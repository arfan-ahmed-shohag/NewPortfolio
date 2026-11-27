import { FaEnvelope } from "react-icons/fa6";
import CodeGlyph from "@/components/hero/CodeGlyph";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import SectionBadge from "@/components/ui/SectionBadge";
import { site, whatsappUrl } from "@/data/site";

type CtaBandProps = {
  badge?: string;
  title?: string;
  /** italic mint word(s) after the title */
  accent?: string;
  text?: string;
  /** main button; the CV button is always shown next to it */
  action?: { label: string; href: string };
};

/** Closing call-to-action shown above the footer. Defaults suit every page but /contact. */
export default function CtaBand({
  badge = "Open to new projects",
  title = "Let's work",
  accent = "together",
  text = "Have a project in mind, or need a developer for your team? Tell me about it and let's build something great.",
  action = { label: "Let's Talk", href: whatsappUrl },
}: CtaBandProps) {
  return (
    <section id="cta" className="relative overflow-hidden section-y">
      <Container>
        <GlassCard className="items-center gap-6 px-6 py-14 text-center lg:py-20">
          {/* faint </> marks on both sides */}
          <CodeGlyph className="pointer-events-none absolute -left-16 top-1/2 hidden w-72 -translate-y-1/2 -rotate-12 text-accent/10 lg:block" />
          <CodeGlyph className="pointer-events-none absolute -right-16 top-1/2 hidden w-72 -translate-y-1/2 rotate-12 text-accent/10 lg:block" />

          <div className="relative">
            <SectionBadge>{badge}</SectionBadge>
          </div>

          <h2 className="heading-section relative max-w-3xl uppercase">
            {title}{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              {accent}
            </span>
          </h2>

          <p className="description relative max-w-xl text-muted">{text}</p>

          <div className="relative flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button href={action.href}>{action.label}</Button>
            <Button href={site.resume} variant="ghost" arrow={false} download>
              Download CV
            </Button>
          </div>

          <a
            href={`mailto:${site.contact.email}`}
            className="relative inline-flex items-center gap-2 text-[15px] text-muted transition-colors hover:text-accent"
          >
            <FaEnvelope className="size-3.5 text-accent" />
            {site.contact.email}
          </a>
        </GlassCard>
      </Container>
    </section>
  );
}
