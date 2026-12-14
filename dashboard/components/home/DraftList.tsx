import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Project } from "@/lib/types";

/** Drafts waiting to be finished; nothing when there are none. */
export default function DraftList({ drafts }: { drafts: Project[] }) {
  if (drafts.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="eyebrow mb-4">Drafts to finish</h2>
      <ul className="panel divide-y divide-border overflow-hidden">
        {drafts.map(({ id, title, category, updatedAt }) => (
          <li key={id}>
            <Link
              href={`/projects/${id}`}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4 transition-colors hover:bg-accent/5 focus-visible:bg-accent/5 focus-visible:outline-none"
            >
              <span className="min-w-0 font-medium">{title}</span>
              <span className="text-sm text-muted">
                {category.name} · changed {formatDate(updatedAt)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
