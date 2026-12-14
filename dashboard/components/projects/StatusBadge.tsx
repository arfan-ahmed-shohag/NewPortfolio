import { statusLabels } from "@/lib/labels";
import type { ProjectStatus } from "@/lib/types";

const colors: Record<ProjectStatus, string> = {
  PUBLISHED: "border-accent/40 bg-accent/10 text-accent",
  DRAFT: "border-warning/40 bg-warning/10 text-warning",
  ARCHIVED: "border-border bg-surface text-muted",
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 text-[13px] font-medium ${colors[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
