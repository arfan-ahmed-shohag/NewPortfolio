import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { categories, projects } from './projects.data.js';

/**
 * Fills the database with the portfolio projects. Safe to run again: rows are
 * matched by slug / name and updated, never duplicated.
 */
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  for (const { category, company, technologies, ...data } of projects) {
    const relations = {
      category: { connect: { name: category } },
      company: {
        connectOrCreate: { where: { name: company }, create: { name: company } },
      },
    };
    const stack = technologies.map((name, i) => ({
      sortOrder: i + 1,
      technology: { connectOrCreate: { where: { name }, create: { name } } },
    }));
    const values = { ...data, ...relations, status: 'PUBLISHED' as const };

    await prisma.project.upsert({
      where: { slug: data.slug },
      create: { ...values, projectTechnologies: { create: stack } },
      update: { ...values, projectTechnologies: { deleteMany: {}, create: stack } },
    });
    console.log(`seeded ${data.slug}`);
  }

  console.log({
    projects: await prisma.project.count(),
    categories: await prisma.category.count(),
    companies: await prisma.company.count(),
    technologies: await prisma.technology.count(),
  });
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
