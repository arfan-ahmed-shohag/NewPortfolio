import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser, Public } from '@nestjs/authentication';
import { ThrottlerGuard } from '@nestjs/throttler';
import type { User } from '../users/users.service.js';
import { type Login, loginSchema } from './auth.schemas.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @UseGuards(ThrottlerGuard)
  @Post('login')
  @HttpCode(200)
  login(@Body({ schema: loginSchema }) body: Login) {
    return this.auth.login(body);
  }

  @Get('me')
  me(@CurrentUser() user: User) {
    return user;
  }
}
