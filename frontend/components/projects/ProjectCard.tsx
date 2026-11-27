import Link from "next/link";
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import ChipList from "@/components/ui/ChipList";
import GlassCard from "@/components/ui/GlassCard";
import type { Project } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";

type ProjectCardProps = {
  project: Project;
  glowDelay?: string;
};

const linkClass =
  "inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-[14px] font-semibold text-foreground transition-colors hover:border-accent/60 hover:bg-accent/5 hover:text-accent";

export default function ProjectCard({ project, glowDelay = "0s" }: ProjectCardProps) {
  const { slug, title, category, summary, role, stack, liveUrl, githubUrl } = project;
  const href = `/projects/${slug}`;
  // "Web Developer at Exprovia" -> "Exprovia"
  const company = role.split(" at ")[1] ?? role;

  return (
    <GlassCard glowDelay={glowDelay} padded={false}>
      <Link
        href={href}
        aria-label={`${title}: view details`}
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

        <ChipList items={stack} />

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={href}
            className="group/link inline-flex items-center gap-2 text-[14px] font-semibold text-accent"
          >
            View details
            <FaArrowRight className="size-3 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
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
      </div>
    </GlassCard>
  );
}
