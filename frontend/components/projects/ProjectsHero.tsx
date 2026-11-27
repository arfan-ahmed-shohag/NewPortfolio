import { FaArrowDown } from "react-icons/fa6";
import SplitHero, { HeroAccent } from "@/components/layout/SplitHero";
import Button, { buttonClasses } from "@/components/ui/Button";
import { services } from "@/data/site";
import ProjectsStats from "./ProjectsStats";

/** Top of /projects: headline and actions on the left, real numbers on the right. */
export default function ProjectsHero() {
  return (
    <SplitHero
      badge="Selected Work"
      title={
        <>
          Real projects, built <HeroAccent>to perform</HeroAccent>
        </>
      }
      description="Full stack apps and business websites I have worked on at Exprovia and CDSER, from the database and APIs to the last pixel on screen."
      points={services.map((s) => s.title)}
      actions={
        <>
          <Button href="/contact">Start a project</Button>
          <a href="#all-projects" className={buttonClasses("ghost", "md")}>
            Browse projects
            <FaArrowDown className="size-3 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </>
      }
      aside={<ProjectsStats />}
    />
  );
}
