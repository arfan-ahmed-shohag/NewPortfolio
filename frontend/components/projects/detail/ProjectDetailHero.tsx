import Link from "next/link";
import { FaArrowUpRightFromSquare, FaChevronRight, FaGithub } from "react-icons/fa6";
import { HeroAccent } from "@/components/layout/SplitHero";
import Button, { buttonClasses } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import HeroBackdrop from "@/components/ui/HeroBackdrop";
import SectionBadge from "@/components/ui/SectionBadge";
import type { Project } from "@/data/projects";
import { whatsappUrl } from "@/data/site";
import ProjectFacts from "./ProjectFacts";

/** same staggered entrance as the other heroes */
const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

/** Breadcrumb, title, summary and actions on the left; key facts on the right. */
export default function ProjectDetailHero({ project }: { project: Project }) {
  const { title, category, summary, liveUrl, githubUrl } = project;
  const words = title.split(" ");
  // the last word is the italic mint accent
  const accent = words.length > 1 ? words.pop() : undefined;

  return (
    // its own tinted panel with a lit bottom edge, so it reads apart from the content
    <section className="relative isolate overflow-hidden border-b border-foreground/10 bg-surface/60 pb-14 pt-28 lg:pb-20 lg:pt-36">
      <HeroBackdrop />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--accent)_70%,transparent),transparent)]"
      />

      <Container className="flex flex-col gap-8 lg:gap-12">
        <nav aria-label="Breadcrumb" className="animate-fade-up" style={delay(0.05)}>
          <ol className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <FaChevronRight className="size-2.5" />
            </li>
            <li>
              <Link href="/projects" className="transition-colors hover:text-accent">
                Projects
              </Link>
            </li>
            <li aria-hidden>
              <FaChevronRight className="size-2.5" />
            </li>
            <li aria-current="page" className="text-foreground">
              {title}
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <div className="animate-fade-up" style={delay(0.12)}>
              <SectionBadge>{category}</SectionBadge>
            </div>

            <h1 className="animate-fade-up heading-page uppercase" style={delay(0.2)}>
              {words.join(" ")} {accent && <HeroAccent>{accent}</HeroAccent>}
            </h1>

            <p className="animate-fade-up description max-w-2xl text-muted" style={delay(0.28)}>
              {summary}
            </p>

            <div className="animate-fade-up flex flex-wrap gap-3 pt-2" style={delay(0.36)}>
              {liveUrl && (
                <Link
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("primary", "md")}
                >
                  Visit website
                  <FaArrowUpRightFromSquare className="size-3" />
                </Link>
              )}
              <Button href={whatsappUrl} variant={liveUrl ? "ghost" : "primary"}>
                Discuss a similar project
              </Button>
              {githubUrl && (
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("ghost", "md")}
                >
                  <FaGithub className="size-4" />
                  Source code
                </Link>
              )}
            </div>
          </div>

          <div className="animate-fade-up min-w-0" style={delay(0.3)}>
            <ProjectFacts project={project} />
          </div>
        </div>
      </Container>
    </section>
  );
}
