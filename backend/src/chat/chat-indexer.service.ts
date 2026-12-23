import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { buildProfileChunks, buildProjectChunks } from '../lib/chat/chunks.js';
import { LLMService } from '../lib/chat/llm.js';

@Injectable()
export class ChatIndexerService {

    constructor(
      private readonly prisma: PrismaService,
      private readonly llm: LLMService,
    ) {}

    async reindexAll() {
    const projects = await this.prisma.project.findMany({
      where: { status: 'PUBLISHED' },
      include: { category: true, company: true, projectTechnologies: { include: { technology: true } } },
    });

    const docs = [
      ...projects.flatMap(buildProjectChunks),
      ...buildProfileChunks(),            // bio, experience, skills, education
    ];

    await this.prisma.$executeRaw`DELETE FROM knowledge_chunks`;
    await this.llm.pgVectorStore.addDocuments(docs);
    return docs.length;
  }

}
