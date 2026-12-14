import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import FormSkeleton from "@/components/projects/form/FormSkeleton";
import ProjectForm from "@/components/projects/form/ProjectForm";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { deleteProject } from "@/lib/actions/projects";
import { ApiError, query } from "@/lib/api";
import type { CategoryWithCount, Project, ProjectOptions } from "@/lib/types";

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
  const [project, categories, options] = await Promise.all([
    findProject(id),
    query<CategoryWithCount[]>("/admin/categories"),
    query<ProjectOptions>("/admin/projects/options"),
  ]);
  return (
    <>
      <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1 basis-64">
          <h1 className="heading-page">Edit project</h1>
          <p className="mt-1 text-muted">{project.title}</p>
        </div>
        <ConfirmDelete
          name={project.title}
          text="Its gallery goes with it. This can't be undone."
          action={deleteProject.bind(null, id, true)}
        />
      </div>
      <ProjectForm
        key={id}
        project={project}
        categories={categories}
        options={options}
      />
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
