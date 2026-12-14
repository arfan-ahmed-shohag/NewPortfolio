"use client";

import { useId, useState, useTransition } from "react";
import { FaPlus } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import type { ActionResult } from "@/lib/actionResult";

type AddItemProps = {
  label: string;
  placeholder: string;
  maxLength: number;
  action: (name: string) => Promise<ActionResult<unknown>>;
};

/** Adds a category or a company: its name is all it needs. */
export default function AddItem({
  label,
  placeholder,
  maxLength,
  action,
}: AddItemProps) {
  const id = useId();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const result = await action(name);
          if (result.ok) setName("");
          setError(
            result.ok ? "" : (Object.values(result.fields)[0] ?? result.message),
          );
        });
      }}
    >
      <Field label={label} htmlFor={id} error={error}>
        <div className="flex flex-wrap gap-3">
          <input
            id={id}
            value={name}
            required
            maxLength={maxLength}
            placeholder={placeholder}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-note`}
            className="control flex-1 basis-40"
          />
          <Button type="submit" disabled={pending}>
            <FaPlus aria-hidden className="size-3.5" />
            {pending ? "Adding…" : "Add"}
          </Button>
        </div>
      </Field>
    </form>
  );
}
