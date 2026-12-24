import type { Transporter } from 'nodemailer';
import { createMailer, readMailSettings } from './mailer.js';

const env = {
  SMTP_HOST: 'smtp.example.test',
  SMTP_USER: 'owner@example.test',
  SMTP_PASSWORD: 'not-a-real-password',
  CONTACT_TO_EMAIL: 'inbox@example.test',
};

describe('readMailSettings', () => {
  it('fills in the port and the sender', () => {
    expect(readMailSettings(env)).toEqual({
      host: 'smtp.example.test',
      port: 587,
      user: 'owner@example.test',
      password: 'not-a-real-password',
      to: 'inbox@example.test',
      from: 'Portfolio <owner@example.test>',
    });
  });

  it('reads the port and the sender when they are given', () => {
    expect(
      readMailSettings({
        ...env,
        SMTP_PORT: '465',
        CONTACT_FROM_EMAIL: 'Arfan <hello@example.test>',
      }),
    ).toMatchObject({ port: 465, from: 'Arfan <hello@example.test>' });
  });

  it('sends from the inbox when the login is no address', () => {
    expect(readMailSettings({ ...env, SMTP_USER: 'apikey' })).toMatchObject({
      from: 'Portfolio <inbox@example.test>',
    });
  });

  it.each([
    ['nothing is set', {}],
    ['everything is empty', { SMTP_HOST: '', SMTP_USER: ' ' }],
    ['the host is missing', { ...env, SMTP_HOST: undefined }],
    ['the password is empty', { ...env, SMTP_PASSWORD: '' }],
    ['the port is no number', { ...env, SMTP_PORT: 'smtp' }],
    ['the inbox is no address', { ...env, CONTACT_TO_EMAIL: 'inbox' }],
  ])('is off when %s', (_, incomplete) => {
    expect(readMailSettings(incomplete)).toBeNull();
    expect(createMailer(incomplete)).toBeNull();
  });
});

describe('createMailer', () => {
  const optionsOf = (settings: Record<string, unknown>) =>
    (createMailer(settings)!.transport as Transporter).options;

  it('makes an SMTP transport without connecting', () => {
    const mailer = createMailer(env)!;
    expect(mailer).toMatchObject({
      from: 'Portfolio <owner@example.test>',
      to: 'inbox@example.test',
    });
    expect(optionsOf(env)).toMatchObject({
      host: 'smtp.example.test',
      port: 587,
      secure: false,
      auth: { user: 'owner@example.test', pass: 'not-a-real-password' },
    });
    // One connection per message: nothing to keep open between requests.
    expect(optionsOf(env)).not.toHaveProperty('pool');
  });

  it('uses TLS from the start on port 465', () => {
    expect(optionsOf({ ...env, SMTP_PORT: '465' })).toMatchObject({
      port: 465,
      secure: true,
    });
  });
});
