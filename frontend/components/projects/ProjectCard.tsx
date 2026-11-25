import Link from "next/link";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import ChipList from "@/components/ui/ChipList";
import GlassCard from "@/components/ui/GlassCard";
import type { Project } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";

type ProjectCardProps = {
  project: Project;
  className?: string;
  glowDelay?: string;
};

const linkClass =
  "inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-[14px] font-semibold text-foreground transition-colors hover:border-accent/60 hover:bg-accent/5 hover:text-accent";

export default function ProjectCard({
  project,
  className = "",
  glowDelay = "0s",
}: ProjectCardProps) {
  const { title, category, summary, role, stack, liveUrl, githubUrl } = project;

  return (
    <GlassCard glowDelay={glowDelay} className={`gap-6 ${className}`}>
      <div className="relative">
        <ProjectPreview project={project} />
      </div>

      <div className="relative flex flex-1 flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="w-fit rounded-full border border-accent/40 bg-accent/5 px-3 py-0.5 text-[13px] font-medium text-accent">
            {category}
          </span>
          <h3 className="font-serif text-[26px] italic leading-tight text-accent">
            {title}
          </h3>
          <p className="text-[13px] text-muted">{role}</p>
        </div>

        <p className="text-[15px] leading-relaxed text-foreground/85">{summary}</p>

        <ChipList items={stack} />

        {(liveUrl || githubUrl) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            {liveUrl && (
              <Link href={liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Live demo
                <FaArrowUpRightFromSquare className="size-3" />
              </Link>
            )}
            {githubUrl && (
              <Link href={githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <FaGithub className="size-4" />
                Code
              </Link>
            )}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
