import CodeGlyph from "@/components/hero/CodeGlyph";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import { whatsappUrl } from "@/data/site";

/** Invitation to get in touch, under the tech stack. Only as tall as its content. */
export default function SimilarProjectCard() {
  return (
    <GlassCard glowDelay="-6s" className="items-start gap-5">
      {/* faint </> mark that straightens on hover */}
      <CodeGlyph className="pointer-events-none absolute -bottom-6 -right-10 w-56 -rotate-12 text-accent/10 transition-all duration-500 group-hover:rotate-0 group-hover:text-accent/20" />
      <h3 className="relative font-serif text-[36px] italic leading-tight text-accent">
        Need something similar?
      </h3>
      <p className="relative max-w-sm text-[16px] leading-relaxed text-muted">
        Tell me about your idea and let&apos;s talk about how to build it.
      </p>
      <Button href={whatsappUrl} className="relative">
        Let&apos;s Talk
      </Button>
    </GlassCard>
  );
}
