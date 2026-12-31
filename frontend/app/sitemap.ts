import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { absoluteUrl } from "@/lib/seo";

/** Every page search engines should know; new case studies join by themselves. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/experience", "/services", "/projects", "/about", "/contact"].map((path) => ({ url: absoluteUrl(path) })),
    ...caseStudies.map(({ slug, image }) => ({
      url: absoluteUrl(`/projects/${slug}`),
      images: [image],
    })),
  ];
}
