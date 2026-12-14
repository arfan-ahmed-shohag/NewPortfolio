import type { Prisma } from '../generated/prisma/client.js';

export const projectInclude = {
  category: { select: { id: true, name: true, slug: true } },
  company: { select: { id: true, name: true } },
  projectTechnologies: {
    select: { technology: { select: { name: true } } },
    orderBy: { sortOrder: 'asc' },
  },
  projectGallery: {
    select: { label: true, url: true },
    orderBy: { sortOrder: 'asc' },
  },
} satisfies Prisma.ProjectInclude;

type ProjectRow = Prisma.ProjectGetPayload<{ include: typeof projectInclude }>;

/** The shape the API answers with: relations flattened to plain values. */
export function toProjectView({
  categoryId: _categoryId,
  companyId: _companyId,
  projectTechnologies,
  projectGallery,
  ...project
}: ProjectRow) {
  return {
    ...project,
    technologies: projectTechnologies.map(({ technology }) => technology.name),
    gallery: projectGallery,
  };
}
