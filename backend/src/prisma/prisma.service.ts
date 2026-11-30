import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client.js';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(configService: ConfigService) {
    const adapter = new PrismaPg({
        connectionString: configService.getOrThrow<string>('DATABASE_URL'),
    });
    super({ adapter });
  }
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
