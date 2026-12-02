import type { IconType } from "react-icons";
import { FaBriefcase, FaBuilding, FaLocationDot, FaUserTie } from "react-icons/fa6";
import GlassCard from "@/components/ui/GlassCard";
import type { Project } from "@/data/projects";
import { experience } from "@/data/site";

/**
 * 2x2 tiles: role, who it was built for, the employer and how the work was done
 * (the category is already the badge above the title).
 */
export default function ProjectFacts({ project }: { project: Project }) {
  // "Web Developer at Exprovia" -> ["Web Developer", "Exprovia"]
  const [role, company] = project.role.split(" at ");
  const job = experience.find((e) => company && e.company.includes(company));

  const facts: { label: string; value?: string; Icon: IconType }[] = [
    { label: "My role", value: role, Icon: FaUserTie },
    { label: "Client", value: project.client, Icon: FaBriefcase },
    { label: "Company", value: company, Icon: FaBuilding },
    { label: "Work type", value: job?.type, Icon: FaLocationDot },
  ];

  return (
    <GlassCard padded={false} className="p-4 sm:p-6">
      <dl className="relative grid grid-cols-2 gap-3">
        {facts
          .filter((fact) => fact.value)
          .map(({ label, value, Icon }) => (
            <div
              key={label}
              className="flex flex-col gap-3 rounded-xl border border-foreground/10 bg-background/40 p-4"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-accent/25 bg-accent/10">
                <Icon aria-hidden className="size-4 text-accent" />
              </span>
              <div>
                <dt className="text-[13px] text-muted">{label}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-foreground">{value}</dd>
              </div>
            </div>
          ))}
      </dl>
    </GlassCard>
  );
}
