import type { Metadata } from "next";
import { Suspense } from "react";
import { FaPlus } from "react-icons/fa6";
import CategoriesDrawer from "@/components/categories/CategoriesDrawer";
import CompaniesDrawer from "@/components/companies/CompaniesDrawer";
import ProjectList, {
  ProjectListSkeleton,
} from "@/components/projects/ProjectList";
import { ButtonLink } from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  return (
    <>
      <PageHeader
        title="Projects"
        text="Every project of the portfolio. Open one to change it."
      >
        <div className="flex flex-wrap gap-3">
          <CategoriesDrawer />
          <CompaniesDrawer />
          <ButtonLink href="/projects/new">
            <FaPlus aria-hidden className="size-3.5" />
            Add project
          </ButtonLink>
        </div>
      </PageHeader>
      <Suspense fallback={<ProjectListSkeleton />}>
        <ProjectList searchParams={searchParams} />
      </Suspense>
    </>
  );
}
