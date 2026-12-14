"use client";

import type { KeyboardEvent } from "react";
import type { FieldErrors } from "@/lib/actionResult";
import { useFormId } from "./FormContext";
import { type SectionKey, sections } from "./sections";

type SectionTabsProps = {
  current: SectionKey;
  onSelect: (key: SectionKey) => void;
  errors: FieldErrors;
};

/** A column beside the form on wide screens, a row above it on the others. */
export default function SectionTabs({
  current,
  onSelect,
  errors,
}: SectionTabsProps) {
  const formId = useFormId();

  // arrow keys move between tabs, Tab goes on into the form
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = sections.findIndex(({ key }) => key === current);
    const last = sections.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const { key } = sections[target];
    onSelect(key);
    document.getElementById(`${formId}-${key}-tab`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Parts of the project"
      onKeyDown={move}
      className="panel flex flex-wrap gap-1 p-2 xl:sticky xl:top-6 xl:flex-col xl:p-3"
    >
      {sections.map(({ key, title, fields }) => {
        const active = key === current;
        return (
          <button
            key={key}
            id={`${formId}-${key}-tab`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={`${formId}-${key}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(key)}
            className={`flex shrink-0 items-center justify-between gap-3 rounded-control px-3.5 py-2.5 text-[15px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
              active
                ? "bg-accent/10 text-accent"
                : "text-muted hover:bg-accent/5 hover:text-foreground"
            }`}
          >
            {title}
            {fields.some((field) => errors[field]) && (
              <span
                role="img"
                aria-label="Has an error"
                className="size-2 rounded-full bg-danger"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
