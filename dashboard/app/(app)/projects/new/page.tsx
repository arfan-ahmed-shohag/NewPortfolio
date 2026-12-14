import type { Metadata } from "next";
import { Suspense } from "react";
import FormSkeleton from "@/components/projects/form/FormSkeleton";
import ProjectForm from "@/components/projects/form/ProjectForm";
import { query } from "@/lib/api";
import type { CategoryWithCount, ProjectOptions } from "@/lib/types";

export const metadata: Metadata = { title: "Add project" };

async function NewProject() {
  const [categories, options] = await Promise.all([
    query<CategoryWithCount[]>("/admin/categories"),
    query<ProjectOptions>("/admin/projects/options"),
  ]);
  return <ProjectForm categories={categories} options={options} />;
}

export default function NewProjectPage() {
  return (
    <>
      <h1 className="heading-page mb-7">Add project</h1>
      <Suspense fallback={<FormSkeleton />}>
        <NewProject />
      </Suspense>
    </>
  );
}
