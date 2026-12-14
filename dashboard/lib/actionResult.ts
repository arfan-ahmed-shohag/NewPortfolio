import "server-only";
import { ApiError } from "./api";

export type ActionResult<T = undefined> =
  { ok: true; data: T } | { ok: false; message: string; fields: FieldErrors };

/** Field name → what is wrong with it. */
export type FieldErrors = Record<string, string>;

/**
 * Runs a change on the API and turns a refusal into something a form can show.
 * An ended session is a message too, not a redirect: that would throw away
 * what was typed.
 */
export async function attempt<T>(
  change: () => Promise<T>,
): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await change() };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (error.status === 401) {
      return failure(
        "Your session has ended. Sign in again in another tab, then come back and save.",
      );
    }
    return fromMessages(error.messages);
  }
}

export const failure = (message: string, fields: FieldErrors = {}) =>
  ({ ok: false, message, fields }) as const;

/** The API writes field errors as "liveUrl: …" or "gallery.0.url: …". */
function fromMessages(messages: string[]) {
  const fields: FieldErrors = {};
  const general: string[] = [];
  for (const message of messages) {
    const match = /^([a-zA-Z]+)(?:\.(\d+))?(?:\.\w+)*: (.+)$/.exec(message);
    if (!match) {
      general.push(message);
      continue;
    }
    const [, field, index, text] = match;
    const readable = inPlainWords(text);
    fields[field] ??= index ? `No. ${+index + 1}: ${readable}` : readable;
  }
  return failure(general.join(" ") || "Some fields need another look.", fields);
}

function inPlainWords(text: string) {
  const tooLong = /^Too big: expected \w+ to have <=(\d+) (\w+)/.exec(text);
  if (tooLong) return `At most ${tooLong[1]} ${tooLong[2]}`;
  if (/^Too small: .* >=1 /.test(text) || text.includes("received undefined")) {
    return "This can't be empty";
  }
  return text;
}
