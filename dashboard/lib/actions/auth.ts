"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { api, ApiError } from "../api";
import { endSession, startSession } from "../session";

export type LoginState = { error: string; email: string };

export async function login(
  _previous: LoginState,
  form: FormData,
): Promise<LoginState> {
  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");
  try {
    const session = await api<{ accessToken: string; expiresIn: number }>(
      "/auth/login",
      { method: "POST", body: { email, password } },
    );
    await startSession(session.accessToken, session.expiresIn);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { error: loginError(error), email };
  }
  redirect("/projects");
}

function loginError({ status, message }: ApiError) {
  if (status === 400 || status === 401) return "Wrong email or password.";
  if (status === 429) return "Too many tries. Wait a minute and try again.";
  return message;
}

export async function logout() {
  await endSession();
  // Drops the pages the browser kept for going back.
  revalidatePath("/", "layout");
  redirect("/login");
}
