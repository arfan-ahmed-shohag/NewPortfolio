import ProjectCard from "@/components/projects/ProjectCard";
import Button from "@/components/ui/Button";
import { getProjects } from "@/lib/projects";

/** The two projects that follow this one (the list wraps around), as full cards. */
export default async function MoreProjects({ slug }: { slug: string }) {
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const others = [...projects.slice(index + 1), ...projects.slice(0, index)].slice(0, 2);

  return (
    <div className="flex flex-col items-center gap-12">
      <div className="grid w-full gap-6 md:grid-cols-2 lg:gap-8">
        {others.map((project, i) => (
          <ProjectCard key={project.slug} project={project} glowDelay={`-${i * 2.3}s`} />
        ))}
      </div>

      <Button href="/projects" variant="ghost">
        View all projects
      </Button>
    </div>
  );
}
