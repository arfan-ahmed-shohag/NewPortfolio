import type { MockInstance } from 'vitest';
import {
  TOTAL_LIMIT,
  VISITOR_LIMIT,
} from '../src/contact/contact-throttler.guard.js';
import type { Mailer } from '../src/contact/mailer.js';
import { createTestApp, fakeMailer } from './create-test-app.js';

type TestApp = Awaited<ReturnType<typeof createTestApp>>;

const message = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  message: 'I would like to talk about a project.',
};

describe('contact', () => {
  let t: TestApp;
  /** Every mail the app handed to the fake mailer. */
  let sendMail: MockInstance<Mailer['transport']['sendMail']>;

  /** A fresh app, so every test starts with empty rate limits. */
  async function start(using: Mailer | null = fakeMailer()) {
    if (using) sendMail = vi.spyOn(using.transport, 'sendMail');
    t = await createTestApp(using);
  }
  afterEach(() => t.app.close());

  /** Posts the form like the portfolio's server does for a visitor. */
  const post = (body: object, visitor = '203.0.113.1') =>
    t.http.post('/api/contact').set('x-visitor-ip', visitor).send(body);

  it('mails a message without a token', async () => {
    await start();
    const { body } = await post({ ...message, company: '' }).expect(200);

    expect(body).toEqual({ ok: true });
    expect(sendMail).toHaveBeenCalledExactlyOnceWith({
      from: 'Portfolio <site@example.test>',
      to: 'owner@example.test',
      replyTo: { name: 'Jane Doe', address: 'jane@example.com' },
      subject: 'Portfolio message from Jane Doe',
      text: 'Name: Jane Doe\nEmail: jane@example.com\n\nI would like to talk about a project.',
    });
  });

  it.each([
    ['a short name', { name: 'J' }, 'Please enter your name.'],
    [
      'a wrong email',
      { email: 'jane@example' },
      'Please enter a valid email address.',
    ],
    [
      'a short message',
      { message: 'Hi' },
      'Your message should be between 10 and 3000 characters.',
    ],
  ])('refuses %s and sends nothing', async (_, change, sentence) => {
    await start();
    const { body } = await post({ ...message, ...change }).expect(400);

    expect(body.message).toEqual([sentence]);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it('refuses a body that is no form', async () => {
    await start();
    await t.http
      .post('/api/contact')
      .set('content-type', 'application/json')
      .send('"hello"')
      .expect(400);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it('tells a bot it worked and sends nothing', async () => {
    await start();
    const { body } = await post({ ...message, company: 'Acme' }).expect(200);

    expect(body).toEqual({ ok: true });
    expect(sendMail).not.toHaveBeenCalled();
  });

  it('answers 503 while SMTP is not set up', async () => {
    await start(null);
    const { body } = await post(message).expect(503);

    expect(body.message).toBe(
      'The contact form is not set up yet. Please email me directly.',
    );
    // Wrong input is still named first, and a bot still learns nothing.
    await post({ ...message, name: '' }).expect(400);
    await post({ ...message, company: 'Acme' }).expect(200);
  });

  it('answers 502 when the mail server refuses', async () => {
    await start({
      ...fakeMailer(),
      transport: { sendMail: () => Promise.reject(new Error('Invalid login')) },
    });
    const { body } = await post(message).expect(502);

    expect(body.message).toBe(
      'Sorry, your message could not be sent. Please try again or email me directly.',
    );
  });

  it('limits the messages of one visitor, not of the others', async () => {
    await start();
    for (let i = 0; i < VISITOR_LIMIT; i++) await post(message).expect(200);

    const { body } = await post(message).expect(429);
    expect(body.message).toBe(
      'Too many messages. Please try again later or email me directly.',
    );
    await post(message, '203.0.113.2').expect(200);
    // Without the header, the address of the caller itself is counted.
    await t.http.post('/api/contact').send(message).expect(200);
    expect(sendMail).toHaveBeenCalledTimes(VISITOR_LIMIT + 2);
  });

  it('limits the messages of everybody together', async () => {
    await start();
    for (let i = 0; i < TOTAL_LIMIT; i++) {
      await post(message, `203.0.113.${i}`).expect(200);
    }

    await post(message, '198.51.100.1').expect(429);
    expect(sendMail).toHaveBeenCalledTimes(TOTAL_LIMIT);
  });
});
