import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/site";
import TimelineItem from "./TimelineItem";

/** /about#experience: every job with all of its highlights on a glowing timeline. */
export default function ExperienceTimeline() {
  return (
    <section id="experience" className="relative isolate scroll-mt-24 overflow-hidden section-y">
      <div aria-hidden className="section-glow absolute inset-0 -z-10" />

      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          badge="Career"
          title="Work"
          accent="Experience"
          subtitle="Where I have worked, what I built there and the tools I used."
        />

        <ol className="flex w-full max-w-6xl flex-col">
          {experience.map((item, i) => (
            <TimelineItem key={item.company} item={item} glowDelay={`-${i * 3.5}s`} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
