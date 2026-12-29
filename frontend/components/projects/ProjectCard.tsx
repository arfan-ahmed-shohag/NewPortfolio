import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import type { CaseStudy } from "@/data/caseStudies";
import ProjectShot from "./ProjectShot";

/** Case studies page: screenshot, category, title and summary. The whole card opens the case study. */
export default function ProjectCard({ study }: { study: CaseStudy }) {
  return (
    <article className="reveal group relative flex flex-col gap-5">
      <ProjectShot
        swap
        study={study}
        sizes="(min-width: 1200px) 550px, (min-width: 768px) 50vw, 100vw"
      />
      <div className="flex flex-col items-start gap-3">
        <p className="text-[13px] font-medium text-accent">{study.category}</p>
        <h3 className="heading-card text-balance">
          <Link
            href={`/projects/${study.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
          >
            {study.title}
          </Link>
        </h3>
        <p className="text-[16px] leading-relaxed text-muted">{study.summary}</p>
        <span
          aria-hidden
          className="mt-1 inline-flex items-center gap-2.5 text-[15px] font-medium transition-colors duration-200 group-hover:text-accent"
        >
          Read the case
          <FaArrowRight className="size-3" />
        </span>
      </div>
    </article>
  );
}
