"use client";

import { useEffect, useState } from "react";
import type { FieldErrors } from "@/lib/actionResult";
import { useFormId } from "./FormContext";
import { sections } from "./sections";

/** Links to the form's parts: marks the one on screen and those with errors. */
export default function SectionNav({ errors }: { errors: FieldErrors }) {
  const formId = useFormId();
  const [current, setCurrent] = useState<string>(sections[0].key);

  useEffect(() => {
    // a thin line at a third of the screen: the section crossing it is current
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        const key = (entry?.target as HTMLElement | undefined)?.dataset.section;
        if (key) setCurrent(key);
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const { key } of sections) {
      const section = document.getElementById(`${formId}-${key}`);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [formId]);

  return (
    <nav
      aria-label="Parts of the project"
      className="panel sticky top-6 hidden p-3 xl:block"
    >
      <p className="eyebrow px-3 pt-2 pb-3">Project</p>
      <ul className="grid gap-1">
        {sections.map(({ key, title, fields }) => {
          const active = key === current;
          return (
            <li key={key}>
              <a
                href={`#${formId}-${key}`}
                aria-current={active ? "location" : undefined}
                className={`flex items-center justify-between rounded-control px-3 py-2 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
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
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
