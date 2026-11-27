import type { Metadata } from "next";
import CtaBand from "@/components/cta/CtaBand";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import ProjectsHero from "@/components/projects/ProjectsHero";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full stack, WordPress and Webflow projects by Arfan Ahmed.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <section id="all-projects" className="relative scroll-mt-20 section-y">
        <Container>
          <ProjectsExplorer />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
