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
  /**
   * TALL full-page screenshot under /public, e.g. "/images/projects/met-club.webp";
   * it scrolls on card hover. A placeholder page is shown when missing.
   */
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
  {
    slug: "real-estate-website",
    title: "Real Estate Website",
    category: "Full Stack",
    summary:
      "A real estate website built at Exprovia, with property listings and a modern, responsive interface.",
    role: "Web Developer at Exprovia",
    // confirm stack
    stack: ["Next.js", "NestJS", "TypeScript"],
    featured: true,
  },
  {
    slug: "car-repair-website",
    title: "Car Repair Business Website",
    category: "WordPress",
    summary:
      "A custom WordPress website for a car repair business, designed to present services clearly and bring in enquiries.",
    role: "Web Developer at Exprovia",
    // confirm stack
    stack: ["WordPress", "Elementor Pro", "ACF"],
    featured: false,
  },
  {
    slug: "beauty-products-store",
    title: "Beauty Products Store",
    category: "WordPress",
    summary:
      "An e-commerce website for a face-care and beauty brand, with a WooCommerce shop that is easy to manage.",
    role: "Web Developer at Exprovia",
    // confirm stack
    stack: ["WordPress", "WooCommerce", "Elementor Pro"],
    featured: false,
  },
];

export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
