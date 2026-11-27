import Link from "next/link";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import GlassCard from "@/components/ui/GlassCard";
import { projects } from "@/data/projects";

/** Previous / next project cards (the list wraps around). */
export default function ProjectPager({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const at = (offset: number) => projects[(index + offset + projects.length) % projects.length];
  const links = [
    { label: "Previous project", project: at(-1), Icon: FaArrowLeft, next: false },
    { label: "Next project", project: at(1), Icon: FaArrowRight, next: true },
  ];

  return (
    <nav aria-label="More projects" className="grid gap-6 sm:grid-cols-2">
      {links.map(({ label, project, Icon, next }) => (
        <GlassCard key={label} padded={false} glowDelay={next ? "-4s" : "0s"}>
          <Link
            href={`/projects/${project.slug}`}
            className={`relative flex flex-1 flex-col gap-2 p-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent ${
              next ? "items-end text-right" : "items-start"
            }`}
          >
            <span
              className={`flex items-center gap-2 text-[13px] text-muted ${
                next ? "flex-row-reverse" : ""
              }`}
            >
              <Icon
                aria-hidden
                className={`size-3 text-accent transition-transform duration-300 ${
                  next ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"
                }`}
              />
              {label}
            </span>
            <span className="font-display text-[20px] font-semibold leading-tight transition-colors group-hover:text-accent">
              {project.title}
            </span>
          </Link>
        </GlassCard>
      ))}
    </nav>
  );
}
