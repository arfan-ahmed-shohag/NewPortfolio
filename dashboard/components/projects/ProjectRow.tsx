import Link from "next/link";
import { FaArrowUpRightFromSquare, FaStar } from "react-icons/fa6";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { deleteProject } from "@/lib/actions/projects";
import { formatDate } from "@/lib/format";
import type { Project } from "@/lib/types";
import Cover from "./Cover";
import StatusBadge from "./StatusBadge";

/** One table row. Small screens show the hidden columns under the title. */
export default function ProjectRow({ project }: { project: Project }) {
  const { id, title, slug, client, company, category, status, liveUrl } =
    project;
  return (
    <tr className="transition-colors hover:bg-accent/5">
      <td className="px-4 py-3.5">
        <div className="flex items-start gap-4 lg:items-center">
          <span className="h-12 w-16 shrink-0">
            <Cover url={project.coverImageUrl} width={64} height={48} />
          </span>
          <div className="min-w-0">
            <Link
              href={`/projects/${id}`}
              className="line-clamp-2 font-semibold hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              {title}
              {project.isFeatured && (
                <FaStar
                  role="img"
                  aria-label="Featured"
                  className="mb-1 ml-2 inline size-3 text-warning"
                />
              )}
            </Link>
            <p className="mt-0.5 font-mono text-xs break-words text-muted max-lg:hidden">
              {slug}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted lg:hidden">
              <StatusBadge status={status} />
              <span>{category.name}</span>
            </div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3.5 max-lg:hidden">
        {client}
        {company && (
          <span className="block text-sm text-muted">via {company.name}</span>
        )}
      </td>
      <td className="px-4 py-3.5 whitespace-nowrap max-lg:hidden">
        {category.name}
      </td>
      <td className="px-4 py-3.5 max-lg:hidden">
        <StatusBadge status={status} />
      </td>
      <td className="px-4 py-3.5 text-sm whitespace-nowrap text-muted max-xl:hidden">
        {formatDate(project.updatedAt)}
      </td>
      <td className="py-3.5 pr-4 align-top lg:align-middle">
        <div className="flex justify-end gap-2 max-sm:flex-col max-sm:items-end">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live site of ${title}`}
              title="Live site"
              className="flex size-10 items-center justify-center rounded-control border border-border text-muted transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              <FaArrowUpRightFromSquare aria-hidden className="size-3.5" />
            </a>
          )}
          <ConfirmDelete
            compact
            name={title}
            text="Its gallery goes with it. This can't be undone."
            action={deleteProject.bind(null, id, false)}
          />
        </div>
      </td>
    </tr>
  );
}
