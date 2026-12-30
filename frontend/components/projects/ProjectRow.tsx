import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import type { CaseStudy } from "@/data/caseStudies";
import ProjectShot from "./ProjectShot";

/** Home and Services pages: picture, text and arrow in one ruled row (stacked on phones). */
export default function ProjectRow({ study }: { study: CaseStudy }) {
  const { slug, title, category, summary, stack } = study;

  return (
    <li className="border-t border-border">
      <Link
        href={`/projects/${slug}`}
        className="group grid items-center gap-6 py-9 focus-visible:outline-2 focus-visible:outline-accent md:grid-cols-[300px_1fr_auto] md:gap-9 lg:grid-cols-[400px_1fr_auto] lg:gap-12"
      >
        <ProjectShot
          swap
          study={study}
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 300px, 100vw"
        />
        <div className="flex flex-col gap-3">
          <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-accent">{category}</p>
          <h3 className="heading-card text-balance transition-colors duration-200 group-hover:text-accent">
            {title}
          </h3>
          <p className="max-w-xl text-[16px] leading-relaxed text-muted">{summary}</p>
          <p className="text-[14px] text-muted">{stack.slice(0, 5).join(", ")}</p>
        </div>
        <FaArrowRight
          aria-hidden
          className="hidden size-5 text-accent transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none md:block"
        />
      </Link>
    </li>
  );
}
