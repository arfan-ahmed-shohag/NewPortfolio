"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { attempt } from "../actionResult";
import { api } from "../api";
import type { Project, ProjectInput } from "../types";

// The API checks the session and every field, so these only pass things on.

const projectPath = (id: string) => `/admin/projects/${encodeURIComponent(id)}`;

/** Adds the project, or changes the one with this id. */
export async function saveProject(id: string | null, input: ProjectInput) {
  const result = await attempt(() =>
    id
      ? api<Project>(projectPath(id), { method: "PATCH", body: input })
      : api<Project>("/admin/projects", { method: "POST", body: input }),
  );
  if (result.ok) {
    revalidatePath("/", "layout");
    if (!id) redirect("/projects");
  }
  return result;
}

/** `leave` goes back to the list, from the deleted project's own page. */
export async function deleteProject(id: string, leave: boolean) {
  const result = await attempt(() =>
    api<undefined>(projectPath(id), { method: "DELETE" }),
  );
  if (result.ok) {
    revalidatePath("/", "layout");
    if (leave) redirect("/projects");
  }
  return result;
}
