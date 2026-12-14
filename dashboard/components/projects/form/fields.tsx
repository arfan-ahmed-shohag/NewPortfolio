"use client";

import type { ComponentProps, ReactNode } from "react";
import Field from "@/components/ui/Field";
import { useField } from "./FormContext";

type Common = { name: string; label: string; hint?: ReactNode };

export function TextField({
  name,
  label,
  hint,
  ...input
}: Common & Omit<ComponentProps<"input">, "name">) {
  const { control, error } = useField(name);
  return (
    <Field
      label={label}
      htmlFor={control.id}
      hint={hint}
      error={error}
      required={input.required}
    >
      <input className="control" {...control} {...input} />
    </Field>
  );
}

export function TextAreaField({
  name,
  label,
  hint,
  ...textarea
}: Common & Omit<ComponentProps<"textarea">, "name">) {
  const { control, error } = useField(name);
  return (
    <Field
      label={label}
      htmlFor={control.id}
      hint={hint}
      error={error}
      required={textarea.required}
    >
      {/* grows with its text */}
      <textarea
        className="control field-sizing-content max-h-[60vh] min-h-24 leading-relaxed"
        {...control}
        {...textarea}
      />
    </Field>
  );
}

export function SelectField({
  name,
  label,
  hint,
  options,
  ...select
}: Common &
  Omit<ComponentProps<"select">, "name"> & { options: Record<string, string> }) {
  const { control, error } = useField(name);
  return (
    <Field label={label} htmlFor={control.id} hint={hint} error={error}>
      <select className="control" {...control} {...select}>
        {Object.entries(options).map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </Field>
  );
}
