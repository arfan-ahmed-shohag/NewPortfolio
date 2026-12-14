import { FaCircleCheck, FaFolderOpen, FaPenRuler, FaTags } from "react-icons/fa6";
import { query } from "@/lib/api";
import type { CategoryWithCount, ProjectPage } from "@/lib/types";
import DraftList from "./DraftList";
import StatCard from "./StatCard";

/** Numbers of what is in the database, each opening its list. */
export default async function Overview() {
  const [published, drafts, categories] = await Promise.all([
    query<ProjectPage>("/admin/projects?status=PUBLISHED&pageSize=1"),
    query<ProjectPage>("/admin/projects?status=DRAFT&pageSize=5"),
    query<CategoryWithCount[]>("/admin/categories"),
  ]);
  const all = categories.reduce((sum, { projectCount }) => sum + projectCount, 0);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          href="/projects"
          icon={FaFolderOpen}
          value={all}
          label="Projects"
          text="Everything you have added."
        />
        <StatCard
          href="/projects?status=PUBLISHED"
          icon={FaCircleCheck}
          value={published.total}
          label="Published"
          text="Public: visitors may see them."
        />
        <StatCard
          href="/projects?status=DRAFT"
          icon={FaPenRuler}
          value={drafts.total}
          label="Drafts"
          text="Only you can see these."
        />
        <StatCard
          href="/categories"
          icon={FaTags}
          value={categories.length}
          label="Categories"
          text="How projects are grouped."
        />
      </ul>
      <DraftList drafts={drafts.items} />
    </>
  );
}

export function OverviewSkeleton() {
  return (
    <div aria-hidden className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="skeleton h-[188px]" />
      ))}
    </div>
  );
}
