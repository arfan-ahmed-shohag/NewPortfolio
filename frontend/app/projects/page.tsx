import type { Metadata } from "next";
import CtaBand from "@/components/cta/CtaBand";
import PageHeader from "@/components/layout/PageHeader";
import ProjectRow from "@/components/projects/ProjectRow";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Case studies",
  description:
    "Full stack and WordPress case studies by Arfan Ahmed: the problem, the work and the result.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="Case studies"
        title={
          <>
            The problem, the work <Em>and the result.</Em>
          </>
        }
        text="A few main projects from more than 50 I have worked on, from a full stack learning platform to booking and club websites."
      />
      <section className="pb-20">
        <Container>
          <h2 className="sr-only">All case studies</h2>
          <ul className="border-b border-border">
            {caseStudies.map((study) => (
              <ProjectRow key={study.slug} study={study} />
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
