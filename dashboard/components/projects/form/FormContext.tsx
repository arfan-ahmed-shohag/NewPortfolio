"use client";

import { createContext, use } from "react";
import type { FieldErrors } from "@/lib/actionResult";

type FormContextValue = { formId: string; errors: FieldErrors };

const FormContext = createContext<FormContextValue | null>(null);

export const FormProvider = FormContext;

function useFormContext() {
  const context = use(FormContext);
  if (!context) throw new Error("This needs a FormProvider around it");
  return context;
}

export const useFormId = () => useFormContext().formId;

/**
 * Props that tie a control, its label and its error together. Ids start with
 * the form's own: the pages left behind stay in the document, hidden.
 */
export function useField(name: string) {
  const { formId, errors } = useFormContext();
  const id = `${formId}-${name}`;
  const error = errors[name];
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
