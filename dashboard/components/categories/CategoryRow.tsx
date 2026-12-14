"use client";

import Link from "next/link";
import ItemRow from "@/components/lists/ItemRow";
import { deleteCategory } from "@/lib/actions/categories";
import { projectCountText } from "@/lib/projectCountText";
import type { CategoryWithCount } from "@/lib/types";
import EditCategory from "./EditCategory";

export default function CategoryRow({
  category,
}: {
  category: CategoryWithCount;
}) {
  const { id, name, slug, projectCount } = category;
  const used = projectCount > 0;
  return (
    <ItemRow
      name={name}
      detail={
        <>
          {slug}
          {" · "}
          {used ? (
            <Link
              href={`/projects?categoryId=${id}`}
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              {projectCountText(projectCount)}
            </Link>
          ) : (
            projectCountText(projectCount)
          )}
        </>
      }
      inUse={
        used
          ? "It still has projects, so it can't be deleted yet. Move them to another category first."
          : undefined
      }
      remove={deleteCategory.bind(null, id)}
      edit={(close) => <EditCategory category={category} onClose={close} />}
    />
  );
}
