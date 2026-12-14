import "server-only";
import { cookies } from "next/headers";

/** Holds the API's access token. Not readable from JavaScript in the browser. */
export const SESSION_COOKIE = "dashboard_session";

const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

export async function getToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function startSession(token: string, maxAge: number) {
  (await cookies()).set(SESSION_COOKIE, token, { ...options, maxAge });
}

export async function endSession() {
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/" });
}
