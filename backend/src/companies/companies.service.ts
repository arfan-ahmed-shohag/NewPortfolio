import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { findByName } from '../lib/find-by-name.js';
import {
  isMissingRow,
  isRelationViolation,
  isUniqueViolation,
} from '../prisma/prisma-errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CompanyInput } from './companies.schemas.js';

const fields = { id: true, name: true } as const;
const nameTaken = () =>
  new ConflictException('name: A company with this name exists');

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const rows = await this.prisma.company.findMany({
      select: { ...fields, _count: { select: { projects: true } } },
      orderBy: { name: 'asc' },
    });
    return rows.map(({ _count, ...company }) => ({
      ...company,
      projectCount: _count.projects,
    }));
  }

  async create({ name }: CompanyInput) {
    await this.refuseTaken(name);
    try {
      return await this.prisma.company.create({
        data: { name },
        select: fields,
      });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async rename(id: string, { name }: CompanyInput) {
    await this.refuseTaken(name, id);
    try {
      return await this.prisma.company.update({
        where: { id },
        data: { name },
        select: fields,
      });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.company.delete({ where: { id } });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  /** The database only refuses the same spelling; "exprovia" is taken too. */
  private async refuseTaken(name: string, ownId?: string) {
    const others = await this.prisma.company.findMany({
      where: { id: { not: ownId } },
      select: fields,
    });
    if (findByName(others, name)) throw nameTaken();
  }
}

function toHttpError(error: unknown) {
  if (isUniqueViolation(error)) return nameTaken();
  if (isRelationViolation(error)) {
    return new ConflictException(
      'This company still has projects. Change or delete them first.',
    );
  }
  if (isMissingRow(error)) return new NotFoundException('Company not found');
  return error;
}
