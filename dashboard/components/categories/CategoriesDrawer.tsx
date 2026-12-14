import { Suspense } from "react";
import { FaTags } from "react-icons/fa6";
import AddItem from "@/components/lists/AddItem";
import Drawer from "@/components/ui/Drawer";
import { createCategory } from "@/lib/actions/categories";
import { getCategories } from "@/lib/api";
import CategoryRow from "./CategoryRow";

async function CategoryList() {
  const categories = await getCategories();
  if (categories.length === 0) {
    return <p className="text-muted">No categories yet. Add the first one.</p>;
  }
  return (
    <ul className="divide-y divide-border rounded-box border border-border bg-background/50">
      {categories.map((category) => (
        <CategoryRow key={category.id} category={category} />
      ))}
    </ul>
  );
}

/** Adds, changes and deletes categories without leaving the project list. */
export default function CategoriesDrawer() {
  return (
    <Drawer
      title="Categories"
      text="Every project belongs to one."
      trigger={
        <>
          <FaTags aria-hidden className="size-3.5" />
          Categories
        </>
      }
    >
      <AddItem
        label="New category"
        placeholder="e.g. Mobile apps"
        maxLength={60}
        action={createCategory}
      />
      <h3 className="eyebrow mt-8 mb-3">All categories</h3>
      <Suspense fallback={<div aria-hidden className="skeleton h-56" />}>
        <CategoryList />
      </Suspense>
    </Drawer>
  );
}
