/** Parts of the form, in page order, and the fields each one holds. */
export const sections = [
  {
    key: "basics",
    title: "Basics",
    fields: ["title", "slug", "categoryId", "summary", "client", "companyId", "role", "workType", "technologies"],
  },
  {
    key: "links",
    title: "Cover and links",
    fields: ["coverImageUrl", "liveUrl", "githubUrl"],
  },
  {
    key: "story",
    title: "Case study",
    fields: ["overview", "challenge", "solution", "features"],
  },
  { key: "gallery", title: "Gallery", fields: ["gallery"] },
  {
    key: "publishing",
    title: "Publishing",
    fields: ["status", "sortOrder", "isFeatured"],
  },
] as const;

export type SectionKey = (typeof sections)[number]["key"];
