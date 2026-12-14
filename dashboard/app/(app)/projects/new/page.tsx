import type { Metadata } from "next";
import { Suspense } from "react";
import FormSkeleton from "@/components/projects/form/FormSkeleton";
import ProjectForm from "@/components/projects/form/ProjectForm";
import PageHeader from "@/components/ui/PageHeader";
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
      <PageHeader
        title="Add project"
        text="It starts as a draft: nothing is public until you publish it."
        back={{ href: "/projects", label: "All projects" }}
      />
      <Suspense fallback={<FormSkeleton />}>
        <NewProject />
      </Suspense>
    </>
  );
}
