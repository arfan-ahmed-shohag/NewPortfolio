import type { Metadata } from "next";
import { Suspense } from "react";
import FormSkeleton from "@/components/projects/form/FormSkeleton";
import ProjectForm from "@/components/projects/form/ProjectForm";
import PageHeader from "@/components/ui/PageHeader";
import { getCategories, getCompanies, query } from "@/lib/api";

export const metadata: Metadata = { title: "Add project" };

async function NewProject() {
  const [categories, companies, technologies] = await Promise.all([
    getCategories(),
    getCompanies(),
    query<string[]>("/admin/projects/technologies"),
  ]);
  return (
    <ProjectForm
      categories={categories}
      companies={companies}
      knownTechnologies={technologies}
    />
  );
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
