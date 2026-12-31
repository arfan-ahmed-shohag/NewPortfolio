import FactList from "@/components/ui/FactList";
import type { CaseStudy } from "@/data/caseStudies";

/** Client, company, role and work type in one ruled row. */
export default function ProjectFacts({ study }: { study: CaseStudy }) {
  return (
    <FactList
      facts={[
        { label: "Client", value: study.client },
        { label: "Built at", value: study.company },
        { label: "My role", value: study.role },
        { label: "Work type", value: study.workType },
      ]}
    />
  );
}
