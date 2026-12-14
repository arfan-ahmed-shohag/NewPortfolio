import { ButtonLink } from "@/components/ui/Button";
import { type ProjectFilters, toQuery } from "@/lib/projectFilters";

export default function Pagination({
  page,
  pages,
  filters,
}: {
  page: number;
  pages: number;
  filters: ProjectFilters;
}) {
  if (pages <= 1) return null;
  const href = (to: number) =>
    `/projects?${toQuery({ ...filters, page: String(to) })}`;
  return (
    <nav
      aria-label="Pages"
      className="mt-5 flex items-center justify-between gap-4"
    >
      <p className="text-sm text-muted">
        Page {page} of {pages}
      </p>
      <div className="flex gap-3">
        {page > 1 && (
          <ButtonLink variant="ghost" href={href(page - 1)}>
            Previous
          </ButtonLink>
        )}
        {page < pages && (
          <ButtonLink variant="ghost" href={href(page + 1)}>
            Next
          </ButtonLink>
        )}
      </div>
    </nav>
  );
}
