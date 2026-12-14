import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PasswordHasher, TokenService } from '@nestjs/authentication';
import { UsersService } from '../users/users.service.js';
import type { Login } from './auth.schemas.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async login({ email, password }: Login) {
    const found = await this.users.findCredentials(email);
    // Always verified, even for an unknown email: the time it takes must not
    // tell which emails have an account.
    const valid = await this.passwordHasher.verify(
      password,
      found?.passwordHash,
    );
    if (!found || !valid) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const issued = await this.tokens.issue(found.user.id, {
      method: 'password',
    });
    return { ...issued, user: found.user };
  }
}
