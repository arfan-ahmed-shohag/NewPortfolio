import type { Metadata } from "next";
import CtaBand from "@/components/cta/CtaBand";
import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsList from "@/components/projects/ProjectsList";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects",
  description:
    "Selected full stack, WordPress and Webflow projects by Arfan Ahmed.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsList />
      <CtaBand />
    </>
  );
}
