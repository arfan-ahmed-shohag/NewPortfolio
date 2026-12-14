import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import CtaBand from "@/components/cta/CtaBand";
import DetailSection from "@/components/projects/detail/DetailSection";
import ProjectCaseStudy from "@/components/projects/detail/ProjectCaseStudy";
import ProjectDetailHero from "@/components/projects/detail/ProjectDetailHero";
import MoreProjects from "@/components/projects/detail/MoreProjects";
import ProjectJsonLd from "@/components/projects/detail/ProjectJsonLd";
import ProjectShowcase from "@/components/projects/detail/ProjectShowcase";
import { site } from "@/data/site";
import { cloudinaryShareImage } from "@/lib/cloudinary";
import { getProject, getProjects } from "@/lib/projects";
import { metaDescription } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  const { title, summary, image } = project;
  const preview = image && cloudinaryShareImage(image);
  return {
    title,
    description: metaDescription(summary),
    alternates: { canonical: `/projects/${slug}` },
    // without a screenshot the preview is the site's own (app/opengraph-image.png)
    ...(preview && {
      openGraph: {
        type: "article",
        siteName: site.name,
        images: { url: preview, width: 1200, height: 630, alt: `${title} screenshot` },
      },
    }),
  };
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
  const project = await getProject(slug);
  if (!project) notFound();

  const { title, category, image, gallery, liveUrl } = project;

  return (
    <>
      <ProjectJsonLd project={project} />
      <ProjectDetailHero project={project} />

      <DetailSection
        badge="Project gallery"
        title="Inside the"
        accent="Project"
        subtitle="A closer look at the pages, shown the way a visitor sees them."
      >
        {/* keyed so the open tab resets when moving to another project */}
        <ProjectShowcase key={slug} project={{ title, category, image, gallery, liveUrl }} />
      </DetailSection>

      <DetailSection
        badge="Case study"
        title="Behind the"
        accent="Build"
        subtitle="What the project is, what I delivered and the tools I used to build it."
        glow
      >
        <ProjectCaseStudy key={slug} project={project} />
      </DetailSection>

      <DetailSection
        badge="More work"
        title="Explore More"
        accent="Projects"
        subtitle="Two more projects to look at: hover a card to scroll through its page."
      >
        <MoreProjects slug={slug} />
      </DetailSection>

      <CtaBand />
    </>
  );
}
