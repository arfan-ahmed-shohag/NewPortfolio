import Image from "next/image";
import type { Project } from "@/data/projects";
import { categoryIcon } from "./categoryIcon";
import ProjectPlaceholder from "./ProjectPlaceholder";

type ProjectPreviewProps = {
  project: Pick<Project, "title" | "category" | "image">;
  className?: string;
};

/**
 * Screenshot window that scrolls from the top to the bottom of the page while the
 * surrounding card (`group`) is hovered. Use a TALL full-page screenshot as `image`.
 * Falls back to a placeholder page until `image` is set.
 */
export default function ProjectPreview({ project, className = "" }: ProjectPreviewProps) {
  return (
    <div className={`relative aspect-[5/4] w-full overflow-hidden bg-background ${className}`}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-[object-position] duration-[1200ms] ease-in-out group-hover:object-bottom group-hover:duration-[5000ms] motion-reduce:transition-none"
        />
      ) : (
        <ProjectPlaceholder Icon={categoryIcon[project.category]} />
      )}
    </div>
  );
}
