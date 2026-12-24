import {
  BadGatewayException,
  Inject,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import type { ContactMessage } from './contact.schemas.js';
import { MAILER, type Mailer } from './mailer.js';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(@Inject(MAILER) private readonly mailer: Mailer | null) {}

  /** Mails a visitor's message to the owner. The form shows the errors as they are. */
  async send({ name, email, message }: ContactMessage) {
    if (!this.mailer) {
      throw new ServiceUnavailableException(
        'The contact form is not set up yet. Please email me directly.',
      );
    }

    try {
      // Awaited before the answer goes out: a serverless function is frozen
      // right after it, and the mail would be lost.
      await this.mailer.transport.sendMail({
        from: this.mailer.from,
        to: this.mailer.to,
        // "Reply" in the mailbox answers the visitor.
        replyTo: { name, address: email },
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
    } catch (error) {
      // An SMTP error names the server and its answer, never the password.
      this.logger.error(
        `A contact message was not sent: ${error instanceof Error ? error.message : String(error)}`,
      );
      throw new BadGatewayException(
        'Sorry, your message could not be sent. Please try again or email me directly.',
      );
    }
  }
}
