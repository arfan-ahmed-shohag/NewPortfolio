import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  type JwtClaims,
  JwtBearerProvider,
} from '@nestjs/authentication';
import { type User, UsersService } from '../users/users.service.js';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
    refreshTokens: false;
  }
}

/** Signs a request in from `Authorization: Bearer <token>`. */
@Injectable()
export class JwtAuthProvider extends JwtBearerProvider<User> {
  constructor(
    private readonly users: UsersService,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerProvider(this, { order: 1 });
  }

  // Read on every request, so a deleted user is signed out at once.
  validate({ sub }: JwtClaims) {
    return sub ? this.users.findById(sub) : null;
  }
}
