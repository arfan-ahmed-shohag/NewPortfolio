import type { IconType } from "react-icons";
import { FaCode, FaMagnifyingGlass, FaPenRuler, FaRocket } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/site";

/** one icon per step, in the same order as `processSteps` */
const icons: IconType[] = [FaMagnifyingGlass, FaPenRuler, FaCode, FaRocket];

export default function WorkProcess() {
  return (
    <section className="relative isolate overflow-hidden section-y">
      <div aria-hidden className="section-glow absolute inset-0 -z-10" />

      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          badge="Process"
          title="How I"
          accent="Work"
          subtitle="Four clear steps that take a project from the first idea to launch."
        />

        <ol className="relative grid w-full gap-x-4 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
          {/* line joining the step icons on wide screens */}
          <span
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-linear-to-r from-accent/20 via-accent/70 to-accent/20 xl:block"
          />
          {processSteps.map((step, i) => (
            <li key={step.title} className="reveal flex flex-col items-center">
              <ToolTile
                Icon={icons[i]}
                accent
                className="relative z-10 w-20"
              />
              <span aria-hidden className="h-6 w-px bg-linear-to-b from-accent/70 to-accent/10" />

              <GlassCard
                glowDelay={`-${i * 1.75}s`}
                className="w-full flex-1 items-center gap-4 text-center transition-transform hover:-translate-y-1.5"
              >
                <span className="relative font-display text-[64px] font-semibold leading-none text-accent/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative -mt-2 font-serif text-[30px] italic leading-tight text-accent">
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
