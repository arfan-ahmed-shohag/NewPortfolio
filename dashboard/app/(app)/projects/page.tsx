import type { Metadata } from "next";
import { Suspense } from "react";
import { FaPlus } from "react-icons/fa6";
import ProjectList, {
  ProjectListSkeleton,
} from "@/components/projects/ProjectList";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1 className="heading-page">Projects</h1>
        <ButtonLink href="/projects/new">
          <FaPlus aria-hidden className="size-3.5" />
          Add project
        </ButtonLink>
      </div>
      <Suspense fallback={<ProjectListSkeleton />}>
        <ProjectList searchParams={searchParams} />
      </Suspense>
    </>
  );
}
