export type ProjectCategory = "Full Stack" | "WordPress" | "Webflow";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** one or two sentences for the card */
  summary: string;
  /** e.g. "Full Stack Developer at CDSER" */
  role: string;
  stack: string[];
  /** path under /public, e.g. "/images/projects/met-club.webp". Placeholder is shown when missing. */
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

/**
 * TODO(owner): replace the placeholder details below with the real ones
 * (stacks marked "confirm", live/GitHub links, screenshots in public/images/projects/).
 */
export const projects: Project[] = [
  {
    slug: "met-club-website",
    title: "Met Club Website",
    category: "Full Stack",
    summary:
      "Website for the Met Club under Save the Children. Built the whole stack, dockerized it with CI/CD and ran it on a VPS with a big page-speed improvement.",
    role: "Full Stack Developer at CDSER",
    stack: ["React", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "TypeScript", "Docker"],
    featured: true,
  },
  {
    slug: "e-learning-platform",
    title: "E-Learning Platform",
    category: "Full Stack",
    summary:
      "A full stack learning platform with TypeScript on both the frontend and the backend. Built at Exprovia.",
    role: "Web Developer at Exprovia",
    // confirm stack
    stack: ["Express", "Supabase", "TypeScript"],
    featured: true,
  },
  {
    slug: "zero-olympiad",
    title: "Zero Olympiad",
    category: "Full Stack",
    summary:
      "An educational platform built at Exprovia with a Next.js frontend and a NestJS backend, written in TypeScript end to end.",
    role: "Web Developer at Exprovia",
    // confirm stack
    stack: ["Next.js", "NestJS", "TypeScript"],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
