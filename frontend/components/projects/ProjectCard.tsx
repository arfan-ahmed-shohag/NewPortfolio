import Link from "next/link";
import { FaPlus } from "react-icons/fa6";
import type { CaseStudy } from "@/data/caseStudies";
import Kicker from "./Kicker";
import ProjectShot from "./ProjectShot";

/** Home page: large picture, title and summary; the short case opens in place. */
export default function ProjectCard({ study }: { study: CaseStudy }) {
  const { slug, title, category, summary, problem, work, result } = study;
  const href = `/projects/${slug}`;
  const story = [
    { label: "The problem.", text: problem },
    { label: "What I did.", text: work.slice(0, 2).join(" ") },
    { label: "The result.", text: result },
  ];

  return (
    <article className="reveal flex flex-col gap-5">
      <div className="group flex flex-col gap-5">
        {/* the title is the link for keyboards and screen readers */}
        <Link href={href} aria-hidden tabIndex={-1}>
          <ProjectShot
            swap
            study={study}
            sizes="(min-width: 1200px) 550px, (min-width: 768px) 50vw, 100vw"
          />
        </Link>
        <div className="flex flex-col gap-3">
          <Kicker>{category}</Kicker>
          <h3 className="heading-card text-balance">
            <Link
              href={href}
              className="transition-colors duration-200 group-hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {title}
            </Link>
          </h3>
          <p className="text-[16px] leading-relaxed text-muted">{summary}</p>
        </div>
      </div>

      <details className="group/case">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-3 text-[15px] font-medium transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
          Read the case
          <FaPlus
            aria-hidden
            className="size-3 text-accent transition-transform duration-200 group-open/case:rotate-45"
          />
        </summary>
        <div className="mt-3 flex flex-col gap-4 border-t border-border pt-5 text-[16px] leading-relaxed text-muted">
          {story.map(({ label, text }) => (
            <p key={label}>
              <strong className="font-semibold text-foreground">{label}</strong> {text}
            </p>
          ))}
          <Link
            href={href}
            className="self-start border-b border-accent pb-0.5 font-medium text-foreground transition-colors duration-200 hover:text-accent"
          >
            Read the full {title.split(", ")[0]} case
          </Link>
        </div>
      </details>
    </article>
  );
}
