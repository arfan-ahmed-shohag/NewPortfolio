"use client";

import { useId, useState, useTransition } from "react";
import { FaPlus } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { createCategory } from "@/lib/actions/categories";

export default function AddCategory() {
  const id = useId();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="panel mb-6 p-5"
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const result = await createCategory(name);
          if (result.ok) setName("");
          setError(
            result.ok ? "" : (Object.values(result.fields)[0] ?? result.message),
          );
        });
      }}
    >
      <Field label="New category" htmlFor={id} error={error}>
        <div className="flex flex-wrap gap-3">
          <input
            id={id}
            value={name}
            required
            maxLength={60}
            placeholder="e.g. Mobile apps"
            onChange={(event) => setName(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-note`}
            className="control flex-1 basis-56"
          />
          <Button type="submit" disabled={pending}>
            <FaPlus aria-hidden className="size-3.5" />
            {pending ? "Adding…" : "Add category"}
          </Button>
        </div>
      </Field>
    </form>
  );
}
