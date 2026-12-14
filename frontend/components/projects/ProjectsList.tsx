import Em from "@/components/ui/Em";
import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { getCategories, getProjects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import ProjectsExplorer from "./ProjectsExplorer";

/** /projects#all-projects: section heading followed by the filterable project grid. */
export default async function ProjectsList() {
  const [projects, categories] = await Promise.all([getProjects(), getCategories()]);

  return (
    <section id="all-projects" className="relative scroll-mt-20 section-y">
      <Container className="flex flex-col items-center gap-12">
        <div className="flex max-w-2xl flex-col items-center gap-5 text-center">
          <SectionBadge>All Projects</SectionBadge>
          <h2 className="heading-section uppercase">
            Explore My <Em>Work</Em>
          </h2>
          <p className="description text-muted">
            Filter by category, hover over a card to scroll through the page, and open any
            project to see the details.
          </p>
        </div>

        <ProjectsExplorer
          categories={categories}
          items={projects.map((project, i) => ({
            slug: project.slug,
            category: project.category,
            card: <ProjectCard project={project} glowDelay={`-${i * 2.3}s`} />,
          }))}
        />
      </Container>
    </section>
  );
}
