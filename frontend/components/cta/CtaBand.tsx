import { FaEnvelope } from "react-icons/fa6";
import CodeGlyph from "@/components/hero/CodeGlyph";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import SectionBadge from "@/components/ui/SectionBadge";
import { site } from "@/data/site";

/** Closing call-to-action shown above the footer. */
export default function CtaBand() {
  return (
    <section id="cta" className="relative overflow-hidden py-12 lg:py-20">
      <Container>
        <GlassCard className="items-center gap-6 px-6 py-14 text-center lg:py-20">
          {/* faint </> marks on both sides */}
          <CodeGlyph className="pointer-events-none absolute -left-16 top-1/2 hidden w-72 -translate-y-1/2 -rotate-12 text-accent/10 lg:block" />
          <CodeGlyph className="pointer-events-none absolute -right-16 top-1/2 hidden w-72 -translate-y-1/2 rotate-12 text-accent/10 lg:block" />

          <div className="relative">
            <SectionBadge>Open to new projects</SectionBadge>
          </div>

          <h2 className="heading-section relative max-w-3xl uppercase">
            Let&apos;s work{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              together
            </span>
          </h2>

          <p className="description relative max-w-xl text-muted">
            Have a project in mind, or need a developer for your team? Tell me about it and
            let&apos;s build something great.
          </p>

          <div className="relative flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button href="/contact">Let&apos;s Talk</Button>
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
