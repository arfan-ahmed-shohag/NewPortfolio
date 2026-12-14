"use client";

import type { ReactNode } from "react";
import { useFormId } from "./FormContext";
import { type SectionKey, sections } from "./sections";

/**
 * One tab's card of fields. The other tabs are only hidden, so what was typed
 * in them stays and is saved with the rest.
 */
export default function Section({
  section,
  current,
  text,
  children,
}: {
  section: SectionKey;
  current: SectionKey;
  text: string;
  children: ReactNode;
}) {
  const formId = useFormId();
  const title = sections.find(({ key }) => key === section)?.title;
  return (
    <section
      id={`${formId}-${section}`}
      role="tabpanel"
      aria-labelledby={`${formId}-${section}-tab`}
      data-section={section}
      hidden={section !== current}
      className="panel p-5 sm:p-7"
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-1 text-[15px] text-muted">{text}</p>
      <div className="mt-6 grid gap-5">{children}</div>
    </section>
  );
}
