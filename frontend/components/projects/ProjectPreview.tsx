import Image from "next/image";
import type { Project } from "@/data/projects";
import { categoryIcon } from "./categoryIcon";
import ProjectPlaceholder from "./ProjectPlaceholder";
import ShotWindow from "./ShotWindow";

/** pixels per second */
const CARD_SPEED = 160;

type ProjectPreviewProps = {
  project: Pick<Project, "title" | "category" | "image">;
  className?: string;
};

/**
 * Screenshot window that slowly scrolls from the top to the bottom of the page while the
 * surrounding card (`group`) is hovered. Use a TALL full-page screenshot as `image`.
 * Falls back to a placeholder page until `image` is set.
 */
export default function ProjectPreview({ project, className = "" }: ProjectPreviewProps) {
  return (
    <div className={`relative aspect-[5/4] w-full overflow-hidden bg-background ${className}`}>
      {project.image ? (
        <ShotWindow speed={CARD_SPEED} className="shot-card absolute inset-0">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            width={1440}
            height={2400}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto min-h-full w-full object-cover object-top"
          />
        </ShotWindow>
      ) : (
        <ProjectPlaceholder Icon={categoryIcon[project.category]} />
      )}
    </div>
  );
}
