type SearchParams = Record<string, string | string[] | undefined>;

const names = ["search", "status", "categoryId", "page"] as const;

export type ProjectFilters = Record<(typeof names)[number], string>;

/** The list's filters from the address bar; "" for the ones not set. */
export function readFilters(params: SearchParams) {
  return Object.fromEntries(
    names.map((name) => [name, [params[name] ?? ""].flat()[0] ?? ""]),
  ) as ProjectFilters;
}

/** Query string with the filters that are set. */
export function toQuery(filters: Partial<ProjectFilters>) {
  const set = Object.entries(filters).filter(([, value]) => value);
  return new URLSearchParams(set).toString();
}
