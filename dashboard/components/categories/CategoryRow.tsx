"use client";

import Link from "next/link";
import { useState } from "react";
import { FaPen } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { deleteCategory } from "@/lib/actions/categories";
import type { CategoryWithCount } from "@/lib/types";
import EditCategory from "./EditCategory";

export default function CategoryRow({
  category,
}: {
  category: CategoryWithCount;
}) {
  const { id, name, slug, projectCount } = category;
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <li className="p-4">
        <EditCategory category={category} onClose={() => setEditing(false)} />
      </li>
    );
  }

  return (
    <li className="flex items-center gap-2 py-3 pr-3 pl-4">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="truncate text-sm text-muted">
          {slug}
          {" · "}
          {projectCount === 0 ? (
            "No projects"
          ) : (
            <Link
              href={`/projects?categoryId=${id}`}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              {projectCount === 1 ? "1 project" : `${projectCount} projects`}
            </Link>
          )}
        </p>
      </div>
      <Button
        variant="ghost"
        aria-label={`Edit ${name}`}
        title="Edit"
        icon
        onClick={() => setEditing(true)}
      >
        <FaPen aria-hidden className="size-3.5" />
      </Button>
      <ConfirmDelete
        compact
        name={name}
        text={
          projectCount > 0
            ? "It still has projects, so it can't be deleted yet. Move them to another category first."
            : "This can't be undone."
        }
        blocked={projectCount > 0}
        action={deleteCategory.bind(null, id)}
      />
    </li>
  );
}
