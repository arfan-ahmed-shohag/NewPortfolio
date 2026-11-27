import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import CtaBand from "@/components/cta/CtaBand";
import ProjectDetailHero from "@/components/projects/detail/ProjectDetailHero";
import ProjectPager from "@/components/projects/detail/ProjectPager";
import ProjectShowcase from "@/components/projects/detail/ProjectShowcase";
import ProjectSidebar from "@/components/projects/detail/ProjectSidebar";
import ProjectStory from "@/components/projects/detail/ProjectStory";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[70svh]" aria-hidden />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { title, category, image, gallery, liveUrl } = project;

  return (
    <>
      <ProjectDetailHero project={project} />

      <section className="relative section-y">
        <Container className="flex flex-col gap-6">
          <div className="mb-4 flex justify-center">
            <SectionHeading badge="Project gallery" title="Inside the" accent="project" />
          </div>

          {/* keyed so the open tab resets when moving to another project */}
          <ProjectShowcase key={slug} project={{ title, category, image, gallery, liveUrl }} />

          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <ProjectStory project={project} />
            <ProjectSidebar project={project} />
          </div>

          <ProjectPager slug={slug} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
