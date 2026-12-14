"use client";

import { useId, useState, useTransition } from "react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import Notice from "@/components/ui/Notice";
import type { FieldErrors } from "@/lib/actionResult";
import { updateCategory } from "@/lib/actions/categories";
import type { Category } from "@/lib/types";

export default function EditCategory({
  category,
  onClose,
}: {
  category: Category;
  onClose: () => void;
}) {
  const id = useId();
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, startTransition] = useTransition();

  const control = (name: "name" | "slug" | "sortOrder") => ({
    id: `${id}-${name}`,
    name,
    required: true,
    defaultValue: category[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": `${id}-${name}-note`,
    className: "control",
  });

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () => {
          const result = await updateCategory(category.id, {
            name: String(data.get("name")),
            slug: String(data.get("slug")),
            sortOrder: Number(data.get("sortOrder")),
          });
          if (result.ok) return onClose();
          setMessage(result.message);
          setErrors(result.fields);
        });
      }}
    >
      {message && <Notice tone="danger">{message}</Notice>}
      <div className="grid gap-4 grid-cols-[minmax(0,1fr)_96px]">
        <Field
          label="Name"
          htmlFor={`${id}-name`}
          error={errors.name}
          className="col-span-2"
        >
          <input {...control("name")} maxLength={60} autoFocus />
        </Field>
        <Field label="Slug" htmlFor={`${id}-slug`} error={errors.slug}>
          <input {...control("slug")} maxLength={120} />
        </Field>
        <Field label="Order" htmlFor={`${id}-sortOrder`} error={errors.sortOrder}>
          <input {...control("sortOrder")} type="number" min={0} max={10000} />
        </Field>
      </div>
      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </Button>
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
