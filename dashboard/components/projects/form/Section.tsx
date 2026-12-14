"use client";

import type { ReactNode } from "react";
import { useFormId } from "./FormContext";
import { type SectionKey, sections } from "./sections";

/** A titled card of fields; the section list links to it. */
export default function Section({
  section,
  text,
  children,
}: {
  section: SectionKey;
  text: string;
  children: ReactNode;
}) {
  const formId = useFormId();
  const title = sections.find(({ key }) => key === section)?.title;
  return (
    <section
      id={`${formId}-${section}`}
      data-section={section}
      className="panel scroll-mt-6 p-5 sm:p-7"
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-1 text-[15px] text-muted">{text}</p>
      <div className="mt-6 grid gap-5">{children}</div>
    </section>
  );
}
