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
import { projectInclude, toProjectView } from './project.view.js';
import type {
  AdminProjectsQuery,
  CreateProject,
  UpdateProject,
} from './projects.schemas.js';

@Injectable()
export class AdminProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async list({
    search,
    status,
    categoryId,
    page,
    pageSize,
  }: AdminProjectsQuery) {
    const contains = { contains: search, mode: 'insensitive' } as const;
    const where: Prisma.ProjectWhereInput = {
      status,
      categoryId,
      OR: search
        ? [
            { title: contains },
            { client: contains },
            { company: { name: contains } },
          ]
        : undefined,
    };
    const [rows, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        include: projectInclude,
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }, { id: 'asc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      this.prisma.project.count({ where }),
    ]);
    return { items: rows.map(toProjectView), total, page, pageSize };
  }

  /** Names already in use, to suggest while filling in the project form. */
  async options() {
    const byName = {
      select: { name: true },
      orderBy: { name: 'asc' },
    } as const;
    const [companies, technologies] = await Promise.all([
      this.prisma.company.findMany(byName),
      this.prisma.technology.findMany(byName),
    ]);
    return {
      companies: companies.map(({ name }) => name),
      technologies: technologies.map(({ name }) => name),
    };
  }

  async findById(id: string) {
    const row = await this.prisma.project.findUnique({
      where: { id },
      include: projectInclude,
    });
    if (!row) throw new NotFoundException('Project not found');
    return toProjectView(row);
  }

  async create({
    company,
    technologies,
    gallery,
    slug,
    ...data
  }: CreateProject) {
    const finalSlug = slug ?? slugify(data.title);
    if (!finalSlug) {
      throw new BadRequestException('slug: Required for this title');
    }
    return this.save(async (tx) =>
      tx.project.create({
        data: {
          ...data,
          slug: finalSlug,
          companyId: await this.companyId(tx, company),
          projectTechnologies: { create: await this.stack(tx, technologies) },
          projectGallery: { create: withOrder(gallery) },
        },
        include: projectInclude,
      }),
    );
  }

  /** Fields left out of `input` keep their value; lists are replaced whole. */
  async update(id: string, input: UpdateProject) {
    const { company, technologies, gallery, ...data } = input;
    return this.save(async (tx) =>
      tx.project.update({
        where: { id },
        data: {
          ...data,
          companyId:
            company === undefined
              ? undefined
              : await this.companyId(tx, company),
          projectTechnologies: technologies && {
            deleteMany: {},
            create: await this.stack(tx, technologies),
          },
          projectGallery: gallery && {
            deleteMany: {},
            create: withOrder(gallery),
          },
        },
        include: projectInclude,
      }),
    );
  }

  async remove(id: string) {
    try {
      await this.prisma.project.delete({ where: { id } });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  /** All or nothing: a refused project leaves no new company or technology. */
  private async save(
    write: (
      tx: Prisma.TransactionClient,
    ) => Promise<Parameters<typeof toProjectView>[0]>,
  ) {
    try {
      return toProjectView(await this.prisma.$transaction(write));
    } catch (error) {
      throw toHttpError(error);
    }
  }

  private async companyId(tx: Prisma.TransactionClient, name: string | null) {
    if (!name) return null;
    const existing = await tx.company.findMany({
      select: { id: true, name: true },
    });
    const match = findByName(existing, name);
    if (match) return match.id;
    const created = await tx.company.create({ data: { name } });
    return created.id;
  }

  /** Reuses technologies by name, so "react" doesn't become a second "React". */
  private async stack(tx: Prisma.TransactionClient, names: string[]) {
    if (names.length === 0) return [];
    const existing = await tx.technology.findMany({
      select: { id: true, name: true },
    });
    const missing = names.filter((name) => !findByName(existing, name));
    const created = await tx.technology.createManyAndReturn({
      data: missing.map((name) => ({ name })),
      select: { id: true, name: true },
    });
    const all = [...existing, ...created];
    return names.map((name, index) => ({
      technologyId: findByName(all, name)!.id,
      sortOrder: index + 1,
    }));
  }
}

const withOrder = <T extends object>(items: T[]) =>
  items.map((item, index) => ({ ...item, sortOrder: index + 1 }));

const findByName = <T extends { name: string }>(rows: T[], name: string) =>
  rows.find((row) => row.name === name) ??
  rows.find((row) => row.name.toLowerCase() === name.toLowerCase());

function toHttpError(error: unknown) {
  if (isUniqueViolation(error)) {
    return new ConflictException('A project with this slug already exists');
  }
  if (isRelationViolation(error)) {
    return new BadRequestException('categoryId: This category does not exist');
  }
  if (isMissingRow(error)) return new NotFoundException('Project not found');
  return error;
}
