import { Public } from '@nestjs/authentication';
import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { type ChatBody, chatBodySchema } from './chat.schemas.js';
import { ChatService } from './chat.service.js';

/** For visitors of the portfolio. Limited, because every answer costs money. */
@Public()
@UseGuards(ThrottlerGuard)
@Controller('chat')
export class ChatController {
  constructor(private readonly chat: ChatService) {}

  @Post()
  @HttpCode(200)
  async ask(@Body({ schema: chatBodySchema }) body: ChatBody) {
    return { answer: await this.chat.ask(body.message, body.history) };
  }
}
