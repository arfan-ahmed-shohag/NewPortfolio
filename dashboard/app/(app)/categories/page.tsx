import type { Metadata } from "next";
import { Suspense } from "react";
import AddCategory from "@/components/categories/AddCategory";
import CategoryRow from "@/components/categories/CategoryRow";
import PageHeader from "@/components/ui/PageHeader";
import { query } from "@/lib/api";
import type { CategoryWithCount } from "@/lib/types";

export const metadata: Metadata = { title: "Categories" };

async function CategoryList() {
  const categories = await query<CategoryWithCount[]>("/admin/categories");
  if (categories.length === 0) {
    return <p className="panel p-6 text-muted">No categories yet.</p>;
  }
  return (
    <ul className="panel divide-y divide-border">
      {categories.map((category) => (
        <CategoryRow key={category.id} category={category} />
      ))}
    </ul>
  );
}

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        title="Categories"
        text="Every project belongs to one. A category with projects can't be deleted."
      />
      <AddCategory />
      <Suspense fallback={<div aria-hidden className="skeleton h-60" />}>
        <CategoryList />
      </Suspense>
    </>
  );
}
