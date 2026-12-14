import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import FormSkeleton from "@/components/projects/form/FormSkeleton";
import ProjectForm from "@/components/projects/form/ProjectForm";
import DeleteCard from "@/components/projects/DeleteCard";
import StatusBadge from "@/components/projects/StatusBadge";
import PageHeader from "@/components/ui/PageHeader";
import { ApiError, getCategories, getCompanies, query } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Project } from "@/lib/types";

export const metadata: Metadata = { title: "Edit project" };

type Params = PageProps<"/projects/[id]">["params"];

/** The project, or the "not found" page when no project has this id. */
async function findProject(id: string) {
  try {
    return await query<Project>(`/admin/projects/${encodeURIComponent(id)}`);
  } catch (error) {
    // 400: the address doesn't hold an id at all
    if (error instanceof ApiError && [400, 404].includes(error.status)) {
      notFound();
    }
    throw error;
  }
}

async function EditProject({ params }: { params: Params }) {
  const { id } = await params;
  const [project, categories, companies, technologies] = await Promise.all([
    findProject(id),
    getCategories(),
    getCompanies(),
    query<string[]>("/admin/projects/technologies"),
  ]);
  return (
    <>
      <PageHeader
        title={project.title}
        back={{ href: "/projects", label: "All projects" }}
      />
      <div className="-mt-4 mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
        <StatusBadge status={project.status} />
        <span className="font-mono text-[13px] break-all">
          /projects/{project.slug}
        </span>
        <span>Last changed {formatDate(project.updatedAt)}</span>
      </div>
      <ProjectForm
        key={id}
        project={project}
        categories={categories}
        companies={companies}
        knownTechnologies={technologies}
      />
      <DeleteCard project={project} />
    </>
  );
}

export default function EditProjectPage({
  params,
}: PageProps<"/projects/[id]">) {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <EditProject params={params} />
    </Suspense>
  );
}
