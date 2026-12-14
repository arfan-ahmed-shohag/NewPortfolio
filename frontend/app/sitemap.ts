import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";

/** Every page search engines should know; new projects join by themselves. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    ...["/", "/projects", "/about", "/contact"].map((path) => ({ url: absoluteUrl(path) })),
    ...projects.map(({ slug, image, updatedAt }) => ({
      url: absoluteUrl(`/projects/${slug}`),
      lastModified: updatedAt,
      // Next.js puts the address in the XML as it is
      images: image ? [image.replaceAll("&", "&amp;")] : [],
    })),
  ];
}
