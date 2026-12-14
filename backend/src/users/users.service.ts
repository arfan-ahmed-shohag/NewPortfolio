import { Injectable } from '@nestjs/common';
import type { User as UserRow } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

/** A user without the password hash: what the rest of the app works with. */
export type User = Pick<UserRow, 'id' | 'email' | 'name' | 'role'>;

const publicFields = { id: true, email: true, name: true, role: true } as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id }, select: publicFields });
  }

  /** Only for checking a password: the hash must not travel any further. */
  async findCredentials(email: string) {
    const found = await this.prisma.user.findUnique({
      where: { email },
      select: { ...publicFields, password: true },
    });
    if (!found) return null;
    const { password: passwordHash, ...user } = found;
    return { user, passwordHash };
  }
}
