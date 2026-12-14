import { query } from "@/lib/api";
import { readFilters, toQuery } from "@/lib/projectFilters";
import type { CategoryWithCount, ProjectPage } from "@/lib/types";
import Pagination from "./Pagination";
import ProjectFilterBar from "./ProjectFilterBar";
import ProjectTable from "./ProjectTable";

export default async function ProjectList({
  searchParams,
}: {
  searchParams: PageProps<"/projects">["searchParams"];
}) {
  const filters = readFilters(await searchParams);
  const filterQuery = toQuery(filters);
  const [projects, categories] = await Promise.all([
    query<ProjectPage>(`/admin/projects?${filterQuery}`),
    query<CategoryWithCount[]>("/admin/categories"),
  ]);
  const { items, total, page, pageSize } = projects;

  return (
    <>
      {/* new filters are a new form: its fields start from the address bar */}
      <ProjectFilterBar
        key={filterQuery}
        filters={filters}
        categories={categories}
      />
      <p role="status" className="mt-5 mb-3 text-sm text-muted">
        {total === 1 ? "1 project" : `${total} projects`}
      </p>
      {items.length > 0 ? (
        <ProjectTable projects={items} />
      ) : (
        <p className="panel px-6 py-12 text-center text-muted">
          {filterQuery
            ? "No project matches. Try another search or clear the filters."
            : "No projects yet. Add the first one."}
        </p>
      )}
      <Pagination
        page={page}
        pages={Math.ceil(total / pageSize)}
        filters={filters}
      />
    </>
  );
}

export function ProjectListSkeleton() {
  return (
    <div aria-hidden>
      <div className="skeleton h-11" />
      <div className="skeleton mt-14 h-[480px]" />
    </div>
  );
}
