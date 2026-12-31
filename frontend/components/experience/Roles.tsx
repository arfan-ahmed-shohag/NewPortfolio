import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/data/site";
import ExperienceItem from "./ExperienceItem";

/** Experience page: every job in full, newest first. */
export default function Roles() {
  return (
    <section id="roles" className="section-y scroll-mt-4 bg-surface">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            stacked
            label="Roles"
            title="What I did"
            accent="in each role."
            text="From the current role back to the first, with the tools I used."
          />
        </div>
        <ol>
          {experience.map((item) => (
            <ExperienceItem key={item.company} item={item} detailed />
          ))}
        </ol>
      </Container>
    </section>
  );
}
