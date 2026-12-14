import "server-only";
import { site } from "@/data/site";

/** Vercel fills this in: the project's own domain, or its vercel.app address without one. */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Address of the live site: canonical links, the sitemap and share images start with it. */
export const siteUrl =
  process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

/** The owner, for structured data. The `@id` ties every page's mention together. */
export const person = {
  "@type": "Person",
  "@id": absoluteUrl("/#person"),
  name: site.name,
  url: absoluteUrl("/"),
};

/** Search results show about this many characters of a description. */
const DESCRIPTION_LENGTH = 160;

/** Cuts a longer text after its last whole word that fits. */
export function metaDescription(text: string) {
  if (text.length <= DESCRIPTION_LENGTH) return text;
  const start = text.slice(0, DESCRIPTION_LENGTH);
  return `${start.slice(0, start.lastIndexOf(" ")).replace(/[\s,.;:—-]+$/, "")}…`;
}
