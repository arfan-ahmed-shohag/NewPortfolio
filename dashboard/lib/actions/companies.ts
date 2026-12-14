"use server";

import { revalidatePath } from "next/cache";
import { attempt } from "../actionResult";
import { api } from "../api";
import type { Company } from "../types";

// The API checks the session and every field, so these only pass things on.

const companyPath = (id: string) =>
  `/admin/companies/${encodeURIComponent(id)}`;

export async function createCompany(name: string) {
  const result = await attempt(() =>
    api<Company>("/admin/companies", { method: "POST", body: { name } }),
  );
  if (result.ok) revalidatePath("/", "layout");
  return result;
}

export async function renameCompany(id: string, name: string) {
  const result = await attempt(() =>
    api<Company>(companyPath(id), { method: "PATCH", body: { name } }),
  );
  if (result.ok) revalidatePath("/", "layout");
  return result;
}

export async function deleteCompany(id: string) {
  const result = await attempt(() =>
    api<undefined>(companyPath(id), { method: "DELETE" }),
  );
  if (result.ok) revalidatePath("/", "layout");
  return result;
}
