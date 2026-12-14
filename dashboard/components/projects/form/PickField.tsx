"use client";

import { useState, useTransition } from "react";
import { FaPlus } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import type { ActionResult } from "@/lib/actionResult";
import { useField } from "./FormContext";

type Item = { id: string; name: string };

type PickFieldProps = {
  name: string;
  label: string;
  items: Item[];
  initial?: string;
  required?: boolean;
  hint?: string;
  /** First option: "Choose a category", or "None" when it may stay empty. */
  emptyText: string;
  /** "New category" */
  newLabel: string;
  newMaxLength: number;
  create: (name: string) => Promise<ActionResult<Item>>;
};

/** Select of saved items, with a way to add one without leaving the form. */
export default function PickField({
  name,
  label,
  items,
  initial = "",
  required = false,
  hint,
  emptyText,
  newLabel,
  newMaxLength,
  create,
}: PickFieldProps) {
  const { control, error } = useField(name);
  const [selected, setSelected] = useState(initial);
  const [added, setAdded] = useState<Item[]>([]);
  const [newName, setNewName] = useState<string | null>(null);
  const [addError, setAddError] = useState("");
  const [pending, startTransition] = useTransition();

  const known = new Set(items.map(({ id }) => id));
  const options = [...items, ...added.filter(({ id }) => !known.has(id))];
  const newId = `${control.id}-new`;

  const add = () => {
    if (!newName?.trim()) return;
    startTransition(async () => {
      const result = await create(newName);
      if (!result.ok) {
        setAddError(Object.values(result.fields)[0] ?? result.message);
        return;
      }
      setAdded((list) => [...list, result.data]);
      setSelected(result.data.id);
      setAddError("");
      setNewName(null);
    });
  };

  return (
    <div className="grid content-start gap-3">
      <Field
        label={label}
        htmlFor={control.id}
        error={error}
        hint={hint}
        required={required}
      >
        <select
          {...control}
          required={required}
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className="control"
        >
          <option value="" disabled={required}>
            {emptyText}
          </option>
          {options.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </Field>
      {newName === null ? (
        <button
          type="button"
          onClick={() => setNewName("")}
          className="inline-flex items-center gap-2 justify-self-start rounded text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <FaPlus aria-hidden className="size-3" />
          {newLabel}
        </button>
      ) : (
        <Field label={newLabel} htmlFor={newId} error={addError}>
          <input
            id={newId}
            value={newName}
            maxLength={newMaxLength}
            autoFocus
            onChange={(event) => setNewName(event.target.value)}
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
            <Button onClick={add} disabled={pending || !newName.trim()}>
              {pending ? "Adding…" : "Add"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setNewName(null);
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
