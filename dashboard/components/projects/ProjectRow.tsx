import Link from "next/link";
import { FaArrowUpRightFromSquare, FaStar } from "react-icons/fa6";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { deleteProject } from "@/lib/actions/projects";
import type { Project } from "@/lib/types";
import Cover from "./Cover";
import StatusBadge from "./StatusBadge";

export default function ProjectRow({ project }: { project: Project }) {
  const { id, title, client, company, category, status, liveUrl } = project;
  return (
    <li className="flex items-start gap-4 p-4 md:items-center">
      <span className="h-14 w-[72px] shrink-0">
        <Cover url={project.coverImageUrl} width={72} height={56} />
      </span>
      <div className="min-w-0 flex-1">
        <Link
          href={`/projects/${id}`}
          className="line-clamp-2 font-medium hover:text-accent focus-visible:outline-2 focus-visible:outline-accent md:line-clamp-1"
        >
          {title}
        </Link>
        <p className="truncate text-sm text-muted">
          {[client, company].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
          <StatusBadge status={status} />
          <span className="text-muted">{category.name}</span>
          {project.isFeatured && (
            <span className="inline-flex items-center gap-1.5 text-muted">
              <FaStar aria-hidden className="size-3 text-warning" />
              Featured
            </span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-2 md:flex-row">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the live site of ${title}`}
            title="Live site"
            className="flex size-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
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
    </li>
  );
}
