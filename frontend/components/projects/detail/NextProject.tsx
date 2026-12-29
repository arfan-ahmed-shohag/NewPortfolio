import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import { caseStudies } from "@/data/caseStudies";

/** Link to the case study after this one (the list wraps around). */
export default function NextProject({ slug }: { slug: string }) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <nav aria-label="Next case study" className="border-t border-border bg-surface">
      <Container>
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between gap-8 py-14 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="flex flex-col gap-3">
            <span className="text-[14px] text-accent">Next case study</span>
            <span className="heading-card transition-colors duration-200 group-hover:text-accent">
              {next.title}
            </span>
          </span>
          <FaArrowRight aria-hidden className="size-5 shrink-0 text-accent" />
        </Link>
      </Container>
    </nav>
  );
}
