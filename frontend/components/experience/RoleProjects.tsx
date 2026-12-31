import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { caseStudies } from "@/data/caseStudies";

/** Experience page: the main projects as text rows: where I built each one and how it ended. */
export default function RoleProjects() {
  return (
    <section id="work" className="section-y scroll-mt-4">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="flex flex-col items-start gap-8 lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            stacked
            label="Projects"
            title="The work"
            accent="behind the roles."
            text="Each one is written up as a case study: the problem, what I built and the result."
          />
          <Button href="/projects" variant="ghost">
            All case studies
          </Button>
        </div>
        <ul className="border-b border-border">
          {caseStudies.map(({ slug, title, company, role, result }) => (
            <li key={slug} className="reveal border-t border-border">
              <Link
                href={`/projects/${slug}`}
                className="group flex items-center justify-between gap-6 py-7 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <div className="flex flex-col gap-1.5">
                  <p className="text-[14px] text-accent">
                    {company} · {role}
                  </p>
                  <h3 className="text-[19px] font-semibold leading-snug transition-colors duration-200 group-hover:text-accent">
                    {title}
                  </h3>
                  <p className="pt-1 text-[16px] leading-relaxed text-muted">{result}</p>
                </div>
                <FaArrowRight
                  aria-hidden
                  className="size-4 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
