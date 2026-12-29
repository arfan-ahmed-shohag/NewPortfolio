import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import ProjectShot from "@/components/projects/ProjectShot";
import NextProject from "@/components/projects/detail/NextProject";
import ProjectFacts from "@/components/projects/detail/ProjectFacts";
import ProjectJsonLd from "@/components/projects/detail/ProjectJsonLd";
import ProjectStory from "@/components/projects/detail/ProjectStory";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { site } from "@/data/site";
import { cloudinaryShareImage } from "@/lib/cloudinary";
import { metaDescription } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const { title, summary, image } = study;
  const preview = cloudinaryShareImage(image);
  return {
    title,
    description: metaDescription(summary),
    alternates: { canonical: `/projects/${slug}` },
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
  const study = getCaseStudy(slug);
  if (!study) notFound();

  // "Name, what it is": the second part is the italic accent
  const [name, ...rest] = study.title.split(", ");

  return (
    <>
      <ProjectJsonLd study={study} />
      <PageHeader
        label={study.category}
        title={
          <>
            {name}, <Em>{rest.join(", ")}</Em>
          </>
        }
        text={study.summary}
      >
        {study.liveUrl && <Button href={study.liveUrl}>Visit the website</Button>}
      </PageHeader>
      <Container className="flex flex-col gap-12 pb-14">
        <ProjectFacts study={study} />
        <ProjectShot study={study} sizes="(min-width: 1200px) 1136px, 100vw" preload />
      </Container>
      <ProjectStory study={study} />
      <NextProject slug={slug} />
    </>
  );
}
