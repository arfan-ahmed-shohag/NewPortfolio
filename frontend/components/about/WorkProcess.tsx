import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import SectionBadge from "@/components/ui/SectionBadge";
import { processSteps } from "@/data/site";

export default function WorkProcess() {
  return (
    <section className="relative py-16 lg:py-24">
      <Container className="flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge>Process</SectionBadge>
          <h2 className="heading-section uppercase">
            How I{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Work
            </span>
          </h2>
        </div>

        <ol className="grid w-full gap-4 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title} className="contents">
              <GlassCard glowDelay={`-${i * 1.75}s`} className="gap-4">
                <span className="relative font-display text-[44px] font-semibold leading-none text-accent/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative font-serif text-[26px] italic leading-tight text-foreground">
                  {step.title}
                </h3>
                <p className="relative text-[15px] leading-relaxed text-muted">
                  {step.description}
                </p>
              </GlassCard>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
