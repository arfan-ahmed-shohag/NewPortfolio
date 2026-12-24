import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ContactController } from './contact.controller.js';
import { ContactService } from './contact.service.js';
import { createMailer, MAIL_VARIABLES, MAILER } from './mailer.js';

@Module({
  controllers: [ContactController],
  providers: [
    ContactService,
    {
      provide: MAILER,
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        createMailer(
          Object.fromEntries(
            MAIL_VARIABLES.map((name) => [name, config.get<string>(name)]),
          ),
        ),
    },
  ],
})
export class ContactModule {}
