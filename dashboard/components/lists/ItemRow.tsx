"use client";

import { type ReactNode, useState } from "react";
import { FaPen } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import type { ActionResult } from "@/lib/actionResult";

type ItemRowProps = {
  name: string;
  /** Line under the name. */
  detail: ReactNode;
  /** In use: it can't be deleted, and this says what to do first. */
  inUse?: string;
  remove: () => Promise<ActionResult>;
  /** The form that takes the row's place while it is edited. */
  edit: (close: () => void) => ReactNode;
};

/** A category or company in its drawer. */
export default function ItemRow({
  name,
  detail,
  inUse,
  remove,
  edit,
}: ItemRowProps) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return <li className="p-4">{edit(() => setEditing(false))}</li>;
  }

  return (
    <li className="flex items-center gap-2 py-3 pr-3 pl-4">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="truncate text-sm text-muted">{detail}</p>
      </div>
      <Button
        variant="ghost"
        icon
        aria-label={`Edit ${name}`}
        title="Edit"
        onClick={() => setEditing(true)}
      >
        <FaPen aria-hidden className="size-3.5" />
      </Button>
      <ConfirmDelete
        compact
        name={name}
        text={inUse ?? "This can't be undone."}
        blocked={Boolean(inUse)}
        action={remove}
      />
    </li>
  );
}
