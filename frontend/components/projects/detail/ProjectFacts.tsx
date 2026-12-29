import type { CaseStudy } from "@/data/caseStudies";

/** Client, company, role and work type in one ruled row. */
export default function ProjectFacts({ study }: { study: CaseStudy }) {
  const facts = [
    { label: "Client", value: study.client },
    { label: "Built at", value: study.company },
    { label: "My role", value: study.role },
    { label: "Work type", value: study.workType },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-7 lg:grid-cols-4">
      {facts.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="text-[14px] text-accent">{label}</dt>
          <dd className="text-[16px] font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
