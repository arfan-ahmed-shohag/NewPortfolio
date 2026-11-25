import Image from "next/image";
import type { IconType } from "react-icons";
import { FaLaptopCode } from "react-icons/fa6";
import { SiWebflow, SiWordpress } from "react-icons/si";
import type { Project, ProjectCategory } from "@/data/projects";

const categoryIcon: Record<ProjectCategory, IconType> = {
  "Full Stack": FaLaptopCode,
  WordPress: SiWordpress,
  Webflow: SiWebflow,
};

/**
 * Browser-window frame for a project screenshot. Falls back to a styled placeholder
 * until `image` is set on the project.
 */
export default function ProjectPreview({
  project,
}: {
  project: Pick<Project, "title" | "category" | "image">;
}) {
  const Icon = categoryIcon[project.category];

  return (
    <div className="relative overflow-hidden rounded-xl border border-foreground/10 bg-background/60 shadow-[0_16px_28px_-12px_var(--background)]">
      {/* window bar */}
      <div className="flex items-center gap-1.5 border-b border-foreground/10 bg-surface/70 px-3 py-2">
        <span className="size-2 rounded-full bg-foreground/20" />
        <span className="size-2 rounded-full bg-foreground/20" />
        <span className="size-2 rounded-full bg-foreground/20" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-background/60" />
      </div>

      <div className="relative aspect-[16/10]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,color-mix(in_srgb,var(--accent-deep)_55%,transparent),transparent_75%)]"
          >
            <div className="bg-dot-grid absolute inset-0 opacity-70" />
            <div className="tool-tile tool-tile-accent flex size-16 items-center justify-center rounded-[22%]">
              <Icon className="size-7 text-accent drop-shadow-[0_0_8px_var(--accent)]" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
