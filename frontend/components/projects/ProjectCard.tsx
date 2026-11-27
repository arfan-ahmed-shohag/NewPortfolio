import Link from "next/link";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { buttonClasses } from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import type { Project } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";

type ProjectCardProps = {
  project: Project;
  glowDelay?: string;
};

export default function ProjectCard({ project, glowDelay = "0s" }: ProjectCardProps) {
  const { slug, title, category, summary, role, liveUrl, githubUrl } = project;
  const href = `/projects/${slug}`;
  // "Web Developer at Exprovia" -> "Exprovia"
  const company = role.split(" at ")[1] ?? role;

  return (
    <GlassCard glowDelay={glowDelay} padded={false}>
      <Link
        href={href}
        aria-label={`${title}: view project`}
        className="relative block border-b border-foreground/10"
      >
        <ProjectPreview project={project} />
      </Link>

      <div className="relative flex flex-1 flex-col items-start gap-3 p-5 sm:p-6">
        <p className="text-[13px] uppercase tracking-[0.14em] text-muted">
          {category} <span className="px-1 text-accent">/</span> {company}
        </p>
        <h3 className="font-display text-[24px] font-semibold leading-tight">
          <Link href={href} className="transition-colors hover:text-accent">
            {title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-[15px] leading-relaxed text-muted">{summary}</p>

        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <Link href={href} className={buttonClasses("primary", "md")}>
            View project
            <FaArrowUpRightFromSquare className="size-3" />
          </Link>
          {liveUrl && (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("ghost", "md")}
            >
              Live demo
            </Link>
          )}
          {githubUrl && (
            <Link
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("ghost", "md")}
            >
              <FaGithub className="size-4" />
              Code
            </Link>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
