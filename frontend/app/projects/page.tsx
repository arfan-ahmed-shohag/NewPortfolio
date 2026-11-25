import type { Metadata } from "next";
import CtaBand from "@/components/cta/CtaBand";
import PageHeader, { Em } from "@/components/layout/PageHeader";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full stack, WordPress and Webflow projects by Arfan Ahmed.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        badge="Portfolio"
        title={
          <>
            My <Em>Work</Em>
          </>
        }
        description="Full stack apps and business websites I have built for real clients and teams."
      />
      <section className="relative py-12 lg:py-16">
        <Container>
          <ProjectsExplorer />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
