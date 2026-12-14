"use client";

import Form from "next/form";
import Link from "next/link";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { statusLabels } from "@/lib/labels";
import type { ProjectFilters } from "@/lib/projectFilters";
import type { Category } from "@/lib/types";

/** Keeps the filters in the address bar; a select applies as soon as it changes. */
export default function ProjectFilterBar({
  filters,
  categories,
}: {
  filters: ProjectFilters;
  categories: Category[];
}) {
  const filtered = filters.search || filters.status || filters.categoryId;
  const submit = (event: React.ChangeEvent<HTMLSelectElement>) =>
    event.target.form?.requestSubmit();

  return (
    <Form
      action="/projects"
      className={`grid gap-3 sm:grid-cols-2 ${
        filtered
          ? "lg:grid-cols-[minmax(0,1fr)_170px_190px_auto]"
          : "lg:grid-cols-[minmax(0,1fr)_170px_190px]"
      }`}
    >
      <div className="relative sm:col-span-2 lg:col-span-1">
        <FaMagnifyingGlass
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3.5 size-3.5 -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          name="search"
          aria-label="Search projects"
          placeholder="Search title, client or company"
          maxLength={100}
          defaultValue={filters.search}
          className="control pl-10"
        />
      </div>
      <select
        name="status"
        aria-label="Status"
        defaultValue={filters.status}
        onChange={submit}
        className="control"
      >
        <option value="">Any status</option>
        {Object.entries(statusLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <select
        name="categoryId"
        aria-label="Category"
        defaultValue={filters.categoryId}
        onChange={submit}
        className="control"
      >
        <option value="">All categories</option>
        {categories.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
      {filtered && (
        <Link
          href="/projects"
          className="self-center justify-self-start px-2 py-2 text-sm font-medium text-muted underline-offset-4 hover:text-accent hover:underline"
        >
          Clear
        </Link>
      )}
    </Form>
  );
}
