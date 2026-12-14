import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { projectInclude, toProjectView } from './project.view.js';
import type { PublicProjectsQuery } from './projects.schemas.js';

/** What visitors of the portfolio may read: published projects only. */
@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async list({ category, featured }: PublicProjectsQuery) {
    const rows = await this.prisma.project.findMany({
      where: {
        status: 'PUBLISHED',
        category: category ? { slug: category } : undefined,
        isFeatured: featured,
      },
      include: projectInclude,
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }, { id: 'asc' }],
    });
    return rows.map(toProjectView);
  }

  async findBySlug(slug: string) {
    const row = await this.prisma.project.findUnique({
      where: { slug, status: 'PUBLISHED' },
      include: projectInclude,
    });
    if (!row) throw new NotFoundException('Project not found');
    return toProjectView(row);
  }
}
