import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { minutes, ThrottlerModule } from '@nestjs/throttler';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtAuthProvider } from './jwt-auth.provider.js';

/**
 * Puts every route behind sign-in: a route that visitors may call needs
 * `@Public()`.
 */
@Module({
  imports: [
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        accessToken: {
          key: config.getOrThrow<string>('JWT_SECRET'),
          ttl: '12h',
        },
        // The dashboard signs in again when the token runs out.
        refreshToken: false,
      }),
    }),
    // Only the login and chat routes use the guard.
    ThrottlerModule.forRoot([{ ttl: minutes(1), limit: 10 }]),
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthProvider],
})
export class AuthModule {}
