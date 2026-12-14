"use client";

import { useState } from "react";
import { FaXmark } from "react-icons/fa6";
import Field from "@/components/ui/Field";
import { useField } from "./FormContext";

type TechnologiesFieldProps = {
  value: string[];
  onChange: (names: string[]) => void;
  suggestions: string[];
};

/** Chips: Enter or a comma adds what was typed, Backspace removes the last. */
export default function TechnologiesField({
  value,
  onChange,
  suggestions,
}: TechnologiesFieldProps) {
  const {
    control: { id, ...control },
    error,
  } = useField("technologies");
  const [text, setText] = useState("");
  const has = (name: string) =>
    value.some((other) => other.toLowerCase() === name.toLowerCase());

  const add = (typed: string) => {
    const names = typed
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name && !has(name));
    if (names.length > 0) onChange([...value, ...names]);
    setText("");
  };

  return (
    <Field
      label="Technologies"
      htmlFor={id}
      error={error}
      hint="Press Enter after each one. They show in this order."
    >
      {value.length > 0 && (
        <ul className="mb-2.5 flex flex-wrap gap-2">
          {value.map((name) => (
            <li
              key={name}
              className="inline-flex items-center rounded-full border border-border bg-background py-1 pr-1 pl-3 text-sm"
            >
              {name}
              <button
                type="button"
                aria-label={`Remove ${name}`}
                onClick={() => onChange(value.filter((other) => other !== name))}
                className="ml-1 flex size-6 items-center justify-center rounded-full text-muted hover:text-danger focus-visible:outline-2 focus-visible:outline-accent"
              >
                <FaXmark aria-hidden className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        id={id}
        aria-invalid={control["aria-invalid"]}
        aria-describedby={control["aria-describedby"]}
        list={`${id}-names`}
        value={text}
        maxLength={60}
        autoComplete="off"
        onChange={(event) => {
          const typed = event.target.value;
          if (typed.includes(",")) add(typed);
          else setText(typed);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault(); // Enter would save the project
            add(text);
          } else if (event.key === "Backspace" && !text) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={() => add(text)}
        className="control"
      />
      <datalist id={`${id}-names`}>
        {suggestions
          .filter((name) => !has(name))
          .map((name) => (
            <option key={name} value={name} />
          ))}
      </datalist>
    </Field>
  );
}
