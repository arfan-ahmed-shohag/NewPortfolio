import "server-only";
import { cacheLife } from "next/cache";

/** Projects and categories, managed in the dashboard and read from the API in `../backend`. */

export type Project = {
  slug: string;
  title: string;
  /** name of its category */
  category: string;
  /** one or two sentences for the card */
  summary: string;
  /** who the project was built for */
  client: string;
  /** e.g. "Full Stack Developer" */
  role: string;
  /** the employer it was built at */
  company?: string;
  /** e.g. "Remote" */
  workType: string;
  stack: string[];
  /** TALL full-page screenshot, scrolls on card hover; a placeholder page is shown without it */
  image: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  /** ISO date */
  updatedAt: string;

  /* ---- detail page (/projects/[slug]); a block is hidden when its field is empty ---- */
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  /** short ticked points: what was built or handled */
  features: string[];
  /** TALL screenshots of several pages; shown as tabs in the browser window */
  gallery: { label: string; image: string }[];
};

const roles = {
  FULLSTACK_DEVELOPER: "Full Stack Developer",
  FRONTEND_DEVELOPER: "Frontend Developer",
  BACKEND_DEVELOPER: "Backend Developer",
  PROJECT_MANAGER: "Project Manager",
};

const workTypes = {
  REMOTE: "Remote",
  ONSITE: "On-site",
  HYBRID: "Hybrid",
  FREELANCE: "Freelance",
};

/** What the API answers with (see `backend/src/projects/project.view.ts`). */
type ApiProject = Pick<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "client"
  | "liveUrl"
  | "githubUrl"
  | "overview"
  | "challenge"
  | "solution"
  | "features"
  | "updatedAt"
> & {
  category: { name: string };
  company: { name: string } | null;
  role: keyof typeof roles;
  workType: keyof typeof workTypes;
  technologies: string[];
  coverImageUrl: string | null;
  gallery: { label: string; url: string }[];
  isFeatured: boolean;
};

async function read<T>(path: string): Promise<T> {
  const base = process.env.API_URL;
  if (!base) throw new Error("API_URL is not set (see .env.example)");
  const response = await fetch(base + path);
  if (!response.ok) throw new Error(`The API answered ${response.status} for ${path}`);
  return response.json();
}

/**
 * Published projects, in the order set in the dashboard. Pages are built from this copy
 * and it is renewed in the background at most once a minute. It never expires, so when
 * the API is down visitors keep seeing the last good copy.
 */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 60 });
  const projects = await read<ApiProject[]>("/projects");
  return projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category.name,
    summary: p.summary,
    client: p.client,
    role: roles[p.role],
    company: p.company?.name,
    workType: workTypes[p.workType],
    stack: p.technologies,
    image: p.coverImageUrl,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
    featured: p.isFeatured,
    updatedAt: p.updatedAt,
    overview: p.overview,
    challenge: p.challenge,
    solution: p.solution,
    features: p.features,
    gallery: p.gallery.map(({ label, url }) => ({ label, image: url })),
  }));
}

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

/** Names of the categories that have published projects, in the dashboard's order. */
export async function getCategories(): Promise<string[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 60 });
  const categories = await read<{ name: string; projectCount: number }[]>("/categories");
  return categories.filter((c) => c.projectCount > 0).map((c) => c.name);
}
