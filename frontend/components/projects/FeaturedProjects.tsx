import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { caseStudies } from "@/data/caseStudies";
import ProjectCard from "./ProjectCard";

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
        <div className="grid items-start gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-y-16">
          {caseStudies.map((study) => (
            <ProjectCard key={study.slug} study={study} />
          ))}
        </div>
        <div>
          <Button href="/projects" variant="ghost" arrow>
            All case studies
          </Button>
        </div>
      </Container>
    </section>
  );
}
