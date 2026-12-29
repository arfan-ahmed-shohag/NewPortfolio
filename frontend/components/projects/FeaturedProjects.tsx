import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { caseStudies } from "@/data/caseStudies";
import ProjectRow from "./ProjectRow";

/** Home page: the main projects. */
export default function FeaturedProjects() {
  return (
    <section id="projects" className="section-y bg-surface">
      <Container className="flex flex-col gap-12">
        <SectionHeader
          label="Case studies"
          title="Selected work,"
          accent="start to finish."
          text="What each client needed, what I built and what changed for them."
        />
        <ul className="border-b border-border">
          {caseStudies.map((study) => (
            <ProjectRow key={study.slug} study={study} />
          ))}
        </ul>
        <div>
          <Button href="/projects" variant="ghost" arrow>
            All case studies
          </Button>
        </div>
      </Container>
    </section>
  );
}
