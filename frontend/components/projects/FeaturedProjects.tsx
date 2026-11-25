import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

/** Home-page teaser: the best three projects + a link to the full /projects page. */
export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative isolate overflow-hidden py-20 lg:py-28">
      {/* top glow, same as the Skills section */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,color-mix(in_srgb,var(--accent-deep)_35%,transparent),transparent_70%)]"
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

        {/* on tablet (2 columns) a lone last card spans both so there is never an empty cell */}
        <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              glowDelay={`-${i * 2.3}s`}
              className="md:max-lg:last:odd:col-span-2"
            />
          ))}
        </div>

        <Button href="/projects" variant="ghost">
          View all projects
        </Button>
      </Container>
    </section>
  );
}
