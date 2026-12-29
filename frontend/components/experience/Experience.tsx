import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/data/site";
import ExperienceItem from "./ExperienceItem";

type ExperienceProps = {
  /** every detail (About page) instead of the short version with a link */
  detailed?: boolean;
};

export default function Experience({ detailed = false }: ExperienceProps) {
  return (
    <section id="experience" className={`section-y scroll-mt-18 ${detailed ? "bg-surface" : ""}`}>
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="flex flex-col items-start gap-8 lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            stacked
            label="Experience"
            title="Where I have"
            accent="worked."
            text="Full stack work in a remote team first, then client projects on-site."
          />
          {!detailed && (
            <Button href="/about#experience" variant="ghost">
              Full experience
            </Button>
          )}
        </div>
        <ol>
          {experience.map((item) => (
            <ExperienceItem key={item.company} item={item} detailed={detailed} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
