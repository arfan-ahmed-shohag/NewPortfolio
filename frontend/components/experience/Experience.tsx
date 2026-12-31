import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/data/site";
import ExperienceItem from "./ExperienceItem";

/** Home page: the jobs in short. The full version is the Experience page. */
export default function Experience() {
  return (
    <section id="experience" className="section-y scroll-mt-4 bg-surface">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="flex flex-col items-start gap-8 lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            stacked
            label="Experience"
            title="Where I have"
            accent="worked."
            text="Full stack work in a remote team first, then client projects on-site."
          />
          <Button href="/experience" variant="ghost">
            Full experience
          </Button>
        </div>
        <ol>
          {experience.map((item) => (
            <ExperienceItem key={item.company} item={item} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
