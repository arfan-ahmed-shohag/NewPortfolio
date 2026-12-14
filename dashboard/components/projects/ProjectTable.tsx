import type { Project } from "@/lib/types";
import ProjectRow from "./ProjectRow";

const columns = [
  { label: "Project" },
  { label: "Client", className: "max-lg:hidden" },
  { label: "Category", className: "max-lg:hidden" },
  { label: "Status", className: "max-lg:hidden" },
  { label: "Updated", className: "max-xl:hidden" },
];

export default function ProjectTable({ projects }: { projects: Project[] }) {
  return (
    <div className="panel overflow-hidden">
      <table className="w-full text-left text-[15px]">
        <thead className="border-b border-border bg-background/50 max-lg:sr-only">
          <tr>
            {columns.map(({ label, className = "" }) => (
              <th
                key={label}
                scope="col"
                className={`eyebrow px-4 py-3.5 ${className}`}
              >
                {label}
              </th>
            ))}
            <th scope="col" className="px-4">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
