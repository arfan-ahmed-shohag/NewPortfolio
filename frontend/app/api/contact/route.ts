const RESEND_URL = "https://api.resend.com/emails";

type Payload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  /** honeypot: real visitors never fill this */
  company?: unknown;
};

const isString = (v: unknown): v is string => typeof v === "string";
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Payload | null;
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });

  // bots fill the hidden field: pretend it worked
  if (isString(body.company) && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const name = isString(body.name) ? body.name.trim() : "";
  const email = isString(body.email) ? body.email.trim() : "";
  const message = isString(body.message) ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100)
    return Response.json({ error: "Please enter your name." }, { status: 400 });
  if (!emailRe.test(email) || email.length > 200)
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (message.length < 10 || message.length > 3000)
    return Response.json(
      { error: "Your message should be between 10 and 3000 characters." },
      { status: 400 },
    );

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return Response.json(
      { error: "The contact form is not set up yet. Please email me directly." },
      { status: 503 },
    );
  }

  const res = await fetch(RESEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return Response.json(
      { error: "Sorry, your message could not be sent. Please try again or email me directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
