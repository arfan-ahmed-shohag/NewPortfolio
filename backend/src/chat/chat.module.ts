import { Module } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { ChatIndexerService } from './chat-indexer.service.js';
import { ChatController } from './chat.controller.js';
import { LLMService } from '../lib/chat/llm.js';

@Module({
  providers: [ChatService, ChatIndexerService, LLMService],
  controllers: [ChatController]
})
export class ChatModule {}
