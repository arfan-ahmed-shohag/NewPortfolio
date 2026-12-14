"use server";

import { revalidatePath } from "next/cache";
import { attempt } from "../actionResult";
import { api } from "../api";
import type { Category } from "../types";

// The API checks the session and every field, so these only pass things on.

const categoryPath = (id: string) =>
  `/admin/categories/${encodeURIComponent(id)}`;

export async function createCategory(name: string) {
  const result = await attempt(() =>
    api<Category>("/admin/categories", { method: "POST", body: { name } }),
  );
  if (result.ok) revalidatePath("/", "layout");
  return result;
}

export async function updateCategory(
  id: string,
  input: Omit<Category, "id">,
) {
  const result = await attempt(() =>
    api<Category>(categoryPath(id), { method: "PATCH", body: input }),
  );
  if (result.ok) revalidatePath("/", "layout");
  return result;
}

export async function deleteCategory(id: string) {
  const result = await attempt(() =>
    api<undefined>(categoryPath(id), { method: "DELETE" }),
  );
  if (result.ok) revalidatePath("/", "layout");
  return result;
}
