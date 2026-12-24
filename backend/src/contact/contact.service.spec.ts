import {
  BadGatewayException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { createTransport } from 'nodemailer';
import { ContactService } from './contact.service.js';
import type { Mailer } from './mailer.js';

const message = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  message: 'I would like to talk about a project.',
};

const address = {
  from: 'Portfolio <site@example.test>',
  to: 'owner@example.test',
};

describe('ContactService', () => {
  it('mails the message to the owner, with the visitor as the reply address', async () => {
    const sendMail = vi.fn().mockResolvedValue({});
    await new ContactService({ ...address, transport: { sendMail } }).send(
      message,
    );

    expect(sendMail).toHaveBeenCalledExactlyOnceWith({
      from: 'Portfolio <site@example.test>',
      to: 'owner@example.test',
      replyTo: { name: 'Jane Doe', address: 'jane@example.com' },
      subject: 'Portfolio message from Jane Doe',
      text: 'Name: Jane Doe\nEmail: jane@example.com\n\nI would like to talk about a project.',
    });
  });

  it('builds a mail nodemailer accepts', async () => {
    // Writes the mail into a buffer instead of sending it.
    const transport = createTransport({ streamTransport: true, buffer: true });
    const sendMail = vi.spyOn(transport, 'sendMail');
    await new ContactService({ ...address, transport }).send(message);

    const info = await sendMail.mock.results[0].value;
    const headers = String(info.message).split('\r\n\r\n')[0];
    expect(info.envelope).toEqual({
      from: 'site@example.test',
      to: ['owner@example.test'],
    });
    expect(headers).toContain('From: Portfolio <site@example.test>');
    expect(headers).toContain('To: owner@example.test');
    expect(headers).toContain('Reply-To: Jane Doe <jane@example.com>');
    expect(headers).toContain('Subject: Portfolio message from Jane Doe');
  });

  it('says so when SMTP is not set up', async () => {
    await expect(new ContactService(null).send(message)).rejects.toThrow(
      new ServiceUnavailableException(
        'The contact form is not set up yet. Please email me directly.',
      ),
    );
  });

  it('says so when the mail server refuses', async () => {
    const mailer: Mailer = {
      ...address,
      transport: {
        sendMail: vi.fn().mockRejectedValue(new Error('Invalid login')),
      },
    };
    await expect(new ContactService(mailer).send(message)).rejects.toThrow(
      new BadGatewayException(
        'Sorry, your message could not be sent. Please try again or email me directly.',
      ),
    );
  });
});
