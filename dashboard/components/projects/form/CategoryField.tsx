"use client";

import { useState, useTransition } from "react";
import { FaPlus } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { createCategory } from "@/lib/actions/categories";
import type { Category } from "@/lib/types";
import { useField } from "./FormContext";

/** Category select, with a way to add one without leaving the form. */
export default function CategoryField({
  categories,
  initial = "",
}: {
  categories: Category[];
  initial?: string;
}) {
  const { control, error } = useField("categoryId");
  const [selected, setSelected] = useState(initial);
  const [added, setAdded] = useState<Category[]>([]);
  const [name, setName] = useState<string | null>(null);
  const [addError, setAddError] = useState("");
  const [pending, startTransition] = useTransition();

  const known = new Set(categories.map(({ id }) => id));
  const options = [...categories, ...added.filter(({ id }) => !known.has(id))];
  const newId = `${control.id}-new`;

  const add = () => {
    if (!name?.trim()) return;
    startTransition(async () => {
      const result = await createCategory(name);
      if (!result.ok) {
        setAddError(Object.values(result.fields)[0] ?? result.message);
        return;
      }
      setAdded((list) => [...list, result.data]);
      setSelected(result.data.id);
      setAddError("");
      setName(null);
    });
  };

  return (
    <div className="grid gap-3">
      <Field label="Category" htmlFor={control.id} error={error} required>
        <select
          {...control}
          required
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className="control"
        >
          <option value="" disabled>
            Choose a category
          </option>
          {options.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </Field>
      {name === null ? (
        <button
          type="button"
          onClick={() => setName("")}
          className="inline-flex items-center gap-2 justify-self-start rounded text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <FaPlus aria-hidden className="size-3" />
          New category
        </button>
      ) : (
        <Field label="New category" htmlFor={newId} error={addError}>
          <input
            id={newId}
            value={name}
            maxLength={60}
            autoFocus
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              event.preventDefault(); // Enter would save the project
              add();
            }}
            aria-invalid={addError ? true : undefined}
            aria-describedby={`${newId}-note`}
            className="control"
          />
          <div className="mt-2 flex gap-2">
            <Button onClick={add} disabled={pending || !name.trim()}>
              {pending ? "Adding…" : "Add"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setName(null);
                setAddError("");
              }}
            >
              Cancel
            </Button>
          </div>
        </Field>
      )}
    </div>
  );
}
