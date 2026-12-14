import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client.js';
import { slugify } from '../lib/slug.js';
import {
  isMissingRow,
  isRelationViolation,
  isUniqueViolation,
} from '../prisma/prisma-errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateCategory, UpdateCategory } from './categories.schemas.js';

const fields = { id: true, name: true, slug: true, sortOrder: true } as const;

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  /** With the number of projects in each: all of them, or only the published. */
  async list({ publishedOnly }: { publishedOnly: boolean }) {
    const where: Prisma.ProjectWhereInput = publishedOnly
      ? { status: 'PUBLISHED' }
      : {};
    const rows = await this.prisma.category.findMany({
      select: { ...fields, _count: { select: { projects: { where } } } },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });
    return rows.map(({ _count, ...category }) => ({
      ...category,
      projectCount: _count.projects,
    }));
  }

  async create({ name, slug = slugify(name), sortOrder }: CreateCategory) {
    if (!slug) {
      throw new BadRequestException('slug: Required for this name');
    }
    try {
      return await this.prisma.category.create({
        data: { name, slug, sortOrder },
        select: fields,
      });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async update(id: string, data: UpdateCategory) {
    try {
      return await this.prisma.category.update({
        where: { id },
        data,
        select: fields,
      });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.category.delete({ where: { id } });
    } catch (error) {
      throw toHttpError(error);
    }
  }
}

function toHttpError(error: unknown) {
  if (isUniqueViolation(error)) {
    return new ConflictException('A category with this name or slug exists');
  }
  if (isRelationViolation(error)) {
    return new ConflictException(
      'This category still has projects. Move or delete them first.',
    );
  }
  if (isMissingRow(error)) return new NotFoundException('Category not found');
  return error;
}
