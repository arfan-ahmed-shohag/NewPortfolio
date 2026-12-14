"use client";

import { createContext, use } from "react";
import type { FieldErrors } from "@/lib/actionResult";

type FormContextValue = { formId: string; errors: FieldErrors };

const FormContext = createContext<FormContextValue | null>(null);

export const FormProvider = FormContext;

/**
 * Props that tie a control, its label and its error together. Ids start with
 * the form's own: the pages left behind stay in the document, hidden.
 */
export function useField(name: string) {
  const context = use(FormContext);
  if (!context) throw new Error("useField needs a FormProvider");
  const id = `${context.formId}-${name}`;
  const error = context.errors[name];
  return {
    error,
    control: {
      id,
      name,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": `${id}-note`,
    },
  } as const;
}
