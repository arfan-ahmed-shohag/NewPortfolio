/**
 * The contact form posts here and this server passes the message on to the API
 * in `../backend`, which checks it and sends the mail. The browser never calls
 * the API itself: `API_URL` is only known on the server.
 */

const notSetUp = "The contact form is not set up yet. Please email me directly.";
const notSent =
  "Sorry, your message could not be sent. Please try again or email me directly.";

/** Answers of the API whose sentence is written for the visitor. */
const shownAsIs = [400, 429, 502, 503];

const failure = (error: string, status: number) => Response.json({ error }, { status });

/**
 * The visitor's address, which the API's limit counts instead of this server's.
 * Vercel writes the header itself, so a visitor cannot make it up there.
 */
function visitorIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  return forwarded || request.headers.get("x-real-ip");
}

export async function POST(request: Request) {
  const apiUrl = process.env.API_URL;
  if (!apiUrl) return failure(notSetUp, 503);

  const body: unknown = await request.json().catch(() => null);
  if (!body) return failure("Invalid request.", 400);

  const headers = new Headers({ "Content-Type": "application/json" });
  const visitor = visitorIp(request);
  if (visitor) headers.set("X-Visitor-IP", visitor);

  const res = await fetch(`${apiUrl}/contact`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  }).catch(() => null);
  if (!res) return failure(notSent, 502);
  if (res.ok) return Response.json({ ok: true });

  // The API answers { message }, as one sentence or a list of them.
  const answer = (await res.json().catch(() => null)) as { message?: unknown } | null;
  const message = Array.isArray(answer?.message) ? answer.message[0] : answer?.message;
  return shownAsIs.includes(res.status) && typeof message === "string"
    ? failure(message, res.status)
    : failure(notSent, 502);
}
