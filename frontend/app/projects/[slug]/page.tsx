import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import CtaBand from "@/components/cta/CtaBand";
import PageHeader from "@/components/layout/PageHeader";
import ProjectPreview from "@/components/projects/ProjectPreview";
import ChipList from "@/components/ui/ChipList";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import { getProject, projects } from "@/data/projects";
import { buttonClasses } from "@/components/ui/Button";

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

  const { title, category, summary, role, stack, liveUrl, githubUrl } = project;

  return (
    <>
      <PageHeader badge={category} title={title} description={summary} />

      <section className="relative py-10 lg:py-16">
        <Container className="flex flex-col gap-8">
          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-accent"
          >
            <FaArrowLeft className="size-3 transition-transform duration-300 group-hover:-translate-x-1" />
            All projects
          </Link>

          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <GlassCard className="p-4 sm:p-6">
              <div className="relative">
                <ProjectPreview project={project} />
              </div>
            </GlassCard>

            <GlassCard className="gap-6">
              <h2 className="relative font-serif text-[26px] italic leading-none text-accent">
                Project info
              </h2>

              <dl className="relative flex flex-col gap-4">
                <div>
                  <dt className="text-[13px] text-muted">Role</dt>
                  <dd className="mt-1 text-[16px] text-foreground/90">{role}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-muted">Category</dt>
                  <dd className="mt-1 text-[16px] text-foreground/90">{category}</dd>
                </div>
                <div>
                  <dt className="mb-2 text-[13px] text-muted">Tech stack</dt>
                  <dd>
                    <ChipList items={stack} />
                  </dd>
                </div>
              </dl>

              {(liveUrl || githubUrl) && (
                <div className="relative mt-auto flex flex-wrap gap-3">
                  {liveUrl && (
                    <Link
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses("primary", "md")}
                    >
                      Live demo
                      <FaArrowUpRightFromSquare className="size-3" />
                    </Link>
                  )}
                  {githubUrl && (
                    <Link
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses("ghost", "md")}
                    >
                      <FaGithub className="size-4" />
                      Source code
                    </Link>
                  )}
                </div>
              )}
            </GlassCard>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
