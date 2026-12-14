import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { getProjects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

/** Home-page teaser: the best four projects + a link to the full /projects page. */
export default async function FeaturedProjects() {
  const featured = (await getProjects()).filter((p) => p.featured).slice(0, 4);
  if (featured.length === 0) return null;

  return (
    <section id="projects" className="relative isolate overflow-hidden section-y">
      {/* soft glow inside the section (shared .section-glow) */}
      <div
        aria-hidden
        className="section-glow absolute inset-0 -z-10"
      />

      <Container className="flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge>Selected Work</SectionBadge>
          <h2 className="heading-section uppercase">
            Featured{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Projects
            </span>
          </h2>
        </div>

        <div className="grid w-full gap-6 md:grid-cols-2 lg:gap-8">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} glowDelay={`-${i * 2.3}s`} />
          ))}
        </div>

        <Button href="/projects" variant="ghost">
          View all projects
        </Button>
      </Container>
    </section>
  );
}
