"use client";

import { useId, useLayoutEffect, useRef, useState, useTransition } from "react";
import { FaTrashCan } from "react-icons/fa6";
import type { ActionResult } from "@/lib/actionResult";
import Button from "./Button";
import Notice from "./Notice";

type ConfirmDeleteProps = {
  /** What is deleted, e.g. the project's title. */
  name: string;
  text: string;
  action: () => Promise<ActionResult>;
  /** Show only the icon. */
  compact?: boolean;
  /** Can't be deleted now: `text` says why, and only Close is offered. */
  blocked?: boolean;
};

/** Delete button that asks first. */
export default function ConfirmDelete({
  name,
  text,
  action,
  compact = false,
  blocked = false,
}: ConfirmDeleteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  // A page left behind is kept hidden: don't come back to an open dialog.
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  const confirm = () =>
    startTransition(async () => {
      const result = await action();
      if (result.ok) dialog.current?.close();
      else setError(result.message);
    });

  return (
    <>
      <Button
        variant="danger"
        aria-label={compact ? `Delete ${name}` : undefined}
        title={compact ? "Delete" : undefined}
        icon={compact}
        onClick={() => {
          setError("");
          dialog.current?.showModal();
        }}
      >
        <FaTrashCan aria-hidden className="size-3.5" />
        {!compact && "Delete"}
      </Button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto w-[calc(100%-40px)] max-w-md rounded-card border border-border bg-surface p-6 text-foreground backdrop:bg-background/80"
      >
        <h2 id={titleId} className="text-lg font-semibold break-words">
          {blocked ? `“${name}” is in use` : `Delete “${name}”?`}
        </h2>
        <p className="mt-2 text-muted">{text}</p>
        {error && (
          <div className="mt-4">
            <Notice tone="danger">{error}</Notice>
          </div>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="ghost"
            autoFocus
            onClick={() => dialog.current?.close()}
          >
            {blocked ? "Close" : "Cancel"}
          </Button>
          {!blocked && (
            <Button variant="danger" disabled={pending} onClick={confirm}>
              {pending ? "Deleting…" : "Delete"}
            </Button>
          )}
        </div>
      </dialog>
    </>
  );
}
