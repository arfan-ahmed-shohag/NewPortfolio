import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { experience } from "@/data/site";
import ExperienceCard from "./ExperienceCard";

/** Home-page teaser: one card per job. The full timeline lives on /about (planned). */
export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-20 lg:py-28">
      <Container className="flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge>Work Experience</SectionBadge>
          <h2 className="heading-section uppercase">
            Where I&apos;ve{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Worked
            </span>
          </h2>
        </div>

        <div className="grid w-full gap-4 md:grid-cols-2">
          {experience.map((item, i) => (
            <ExperienceCard
              key={item.company}
              item={item}
              glowDelay={`-${i * 3.5}s`}
            />
          ))}
        </div>

        <Button href="/about#experience" variant="ghost">
          View full timeline
        </Button>
      </Container>
    </section>
  );
}
