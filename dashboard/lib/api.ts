import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getToken } from "./session";
import type { CategoryWithCount, CompanyWithCount, User } from "./types";

/** An answer other than 2xx, or no answer at all (status 503). */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly messages: string[],
  ) {
    super(messages.join("\n"));
  }
}

type Options = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
};

/** Calls the API as the signed-in user. Throws an ApiError when it refuses. */
export async function api<T>(path: string, { method, body }: Options = {}) {
  const base = process.env.API_URL;
  if (!base) throw new Error("API_URL is not set (see .env.example)");
  const token = await getToken();

  let response: Response;
  try {
    response = await fetch(base + path, {
      method,
      headers: {
        ...(token && { authorization: `Bearer ${token}` }),
        ...(body !== undefined && { "content-type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch (error) {
    console.error(`API unreachable: ${method ?? "GET"} ${path}`, error);
    throw new ApiError(503, ["The API can't be reached. Is it running?"]);
  }

  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.message ?? `The API answered ${response.status}`;
    throw new ApiError(response.status, [message].flat());
  }
  return data as T;
}

/** For reading data in a page: an ended session goes to the login page. */
export async function query<T>(path: string) {
  try {
    return await api<T>(path);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/login");
    throw error;
  }
}

// Asked for once per page, however many of its parts need them.
export const getUser = cache(() => query<User>("/auth/me"));
export const getCategories = cache(() =>
  query<CategoryWithCount[]>("/admin/categories"),
);
export const getCompanies = cache(() =>
  query<CompanyWithCount[]>("/admin/companies"),
);
