import { FaArrowDown, FaCheck } from "react-icons/fa6";
import Button, { buttonClasses } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { services } from "@/data/site";
import ProjectsHeroBackdrop from "./ProjectsHeroBackdrop";
import ProjectsStats from "./ProjectsStats";

/** Top of /projects: headline and actions on the left, real numbers on the right. */
export default function ProjectsHero() {
  return (
    <section className="relative isolate overflow-hidden pb-12 pt-32 lg:pb-16 lg:pt-44">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_20%_20%,color-mix(in_srgb,var(--accent-deep)_38%,transparent),transparent_70%)]"
      />
      <ProjectsHeroBackdrop />

      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <SectionBadge>Selected Work</SectionBadge>

          <h1 className="heading-page uppercase">
            Real projects, built{" "}
            <span className="whitespace-nowrap font-serif text-[1.15em] font-normal normal-case italic text-accent">
              to perform
            </span>
          </h1>

          <p className="description max-w-xl text-muted">
            Full stack apps and business websites I have worked on at Exprovia and CDSER,
            from the database and APIs to the last pixel on screen.
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {services.map((service) => (
              <li
                key={service.id}
                className="inline-flex items-center gap-2 text-[14px] text-foreground/90"
              >
                <span className="flex size-5 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
                  <FaCheck className="size-2.5 text-accent" />
                </span>
                {service.title}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/contact">Start a project</Button>
            <a href="#all-projects" className={buttonClasses("ghost", "md")}>
              Browse projects
              <FaArrowDown className="size-3 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        <ProjectsStats />
      </Container>
    </section>
  );
}
