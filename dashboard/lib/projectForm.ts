import type {
  GalleryImage,
  ProjectInput,
  ProjectRole,
  ProjectStatus,
  WorkType,
} from "./types";

/** The lists of the form, which live in React state instead of its fields. */
export type FormLists = { technologies: string[]; gallery: GalleryImage[] };

/** What to send to the API. It trims the text and stores "" as empty. */
export function readProjectForm(
  form: HTMLFormElement,
  { technologies, gallery }: FormLists,
): ProjectInput {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();
  return {
    title: text("title"),
    slug: text("slug") || undefined,
    categoryId: text("categoryId"),
    companyId: text("companyId") || null,
    client: text("client"),
    role: text("role") as ProjectRole,
    workType: text("workType") as WorkType,
    summary: text("summary"),
    overview: text("overview"),
    challenge: text("challenge"),
    solution: text("solution"),
    features: text("features")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    technologies,
    coverImageUrl: text("coverImageUrl"),
    liveUrl: text("liveUrl"),
    githubUrl: text("githubUrl"),
    gallery: gallery.filter(({ label, url }) => label.trim() || url.trim()),
    isFeatured: data.get("isFeatured") === "on",
    sortOrder: Number(text("sortOrder")),
    status: text("status") as ProjectStatus,
  };
}
