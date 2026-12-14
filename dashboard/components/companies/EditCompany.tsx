"use client";

import { useId, useState, useTransition } from "react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { renameCompany } from "@/lib/actions/companies";
import type { Company } from "@/lib/types";

export default function EditCompany({
  company,
  onClose,
}: {
  company: Company;
  onClose: () => void;
}) {
  const id = useId();
  const [name, setName] = useState(company.name);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const result = await renameCompany(company.id, name);
          if (result.ok) return onClose();
          setError(result.fields.name ?? result.message);
        });
      }}
    >
      <Field label="Name" htmlFor={id} error={error}>
        <input
          id={id}
          value={name}
          required
          maxLength={100}
          autoFocus
          onChange={(event) => setName(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-note`}
          className="control"
        />
      </Field>
      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </Button>
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
