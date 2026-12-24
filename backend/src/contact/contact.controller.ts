import { Public } from '@nestjs/authentication';
import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { ContactThrottlerGuard } from './contact-throttler.guard.js';
import { type ContactBody, contactSchema } from './contact.schemas.js';
import { ContactService } from './contact.service.js';

/** For visitors of the portfolio: the contact form. */
@Public()
@UseGuards(ContactThrottlerGuard)
@Controller('contact')
export class ContactController {
  constructor(private readonly contact: ContactService) {}

  @Post()
  @HttpCode(200)
  async send(@Body({ schema: contactSchema }) body: ContactBody) {
    // No body = a bot filled in the hidden field. It is told it worked.
    if (body) await this.contact.send(body);
    return { ok: true };
  }
}
