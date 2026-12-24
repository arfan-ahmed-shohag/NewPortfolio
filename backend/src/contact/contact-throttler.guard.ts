import { isIP } from 'node:net';
import { Injectable } from '@nestjs/common';
import { hours, minutes, ThrottlerGuard } from '@nestjs/throttler';

/** The portfolio's server calls this API for the visitor and names them here. */
export const VISITOR_IP_HEADER = 'x-visitor-ip';

export const VISITOR_LIMIT = 5;
export const TOTAL_LIMIT = 20;

/**
 * The contact form's own limits, because every accepted message sends a mail:
 * a few per visitor, and a ceiling for everybody together. The header can be
 * made up by someone who calls the API directly, so the ceiling is what really
 * bounds the mail a flood can cause.
 */
@Injectable()
export class ContactThrottlerGuard extends ThrottlerGuard {
  protected errorMessage =
    'Too many messages. Please try again later or email me directly.';

  async onModuleInit() {
    await super.onModuleInit();
    this.throttlers = [
      {
        name: 'visitor',
        ttl: minutes(10),
        limit: VISITOR_LIMIT,
        getTracker: (req) => {
          const forwarded: unknown = req.headers[VISITOR_IP_HEADER];
          const visitor =
            typeof forwarded === 'string' && isIP(forwarded) ? forwarded : null;
          return this.getTracker({ ip: visitor ?? req.ip });
        },
      },
      {
        name: 'total',
        ttl: hours(1),
        limit: TOTAL_LIMIT,
        getTracker: () => 'everybody',
      },
    ];
  }

  protected getErrorMessage() {
    return Promise.resolve(this.errorMessage);
  }
}
