import type { Metadata } from "next";
import Education from "@/components/about/Education";
import CtaBand from "@/components/cta/CtaBand";
import ExperienceHeader from "@/components/experience/ExperienceHeader";
import RoleProjects from "@/components/experience/RoleProjects";
import Roles from "@/components/experience/Roles";
import Skills from "@/components/skills/Skills";

export const metadata: Metadata = {
  alternates: { canonical: "/experience" },
  title: "Experience",
  description:
    "Arfan Ahmed's work as a web developer at Exprovia and a remote full stack developer at CDSER: roles, projects and tools.",
};

export default function ExperiencePage() {
  return (
    <>
      <ExperienceHeader />
      <Roles />
      <RoleProjects />
      <Skills shaded />
      <Education />
      <CtaBand />
    </>
  );
}
