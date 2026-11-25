import ExperienceCard from "@/components/experience/ExperienceCard";
import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { experience } from "@/data/site";

/** /about#experience: every job with all of its highlights, joined by a vertical line. */
export default function ExperienceTimeline() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-16 lg:py-24">
      <Container className="flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge>Career</SectionBadge>
          <h2 className="heading-section uppercase">
            Work{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Experience
            </span>
          </h2>
        </div>

        <ol className="relative flex w-full max-w-4xl flex-col gap-8 pl-8 md:pl-12">
          {/* the line */}
          <span
            aria-hidden
            className="absolute bottom-0 left-[7px] top-2 w-px bg-linear-to-b from-accent/70 via-accent/25 to-transparent md:left-[15px]"
          />
          {experience.map((item, i) => (
            <li key={item.company} className="relative">
              {/* the dot */}
              <span
                aria-hidden
                className="absolute -left-8 top-9 size-3.5 rounded-full border-2 border-accent bg-background shadow-[0_0_12px_var(--accent)] md:-left-12 md:size-4"
              />
              <ExperienceCard item={item} glowDelay={`-${i * 3.5}s`} highlightCount={item.highlights.length} />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
