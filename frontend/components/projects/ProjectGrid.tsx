import type { CaseStudy } from "@/data/caseStudies";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ studies }: { studies: CaseStudy[] }) {
  return (
    <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
      {studies.map((study) => (
        <ProjectCard key={study.slug} study={study} />
      ))}
    </div>
  );
}
