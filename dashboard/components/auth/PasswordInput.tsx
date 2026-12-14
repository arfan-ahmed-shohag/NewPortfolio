"use client";

import { type ComponentProps, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

/** Password field with a button that shows what was typed. */
export default function PasswordInput({
  className = "",
  ...input
}: Omit<ComponentProps<"input">, "type">) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? FaEyeSlash : FaEye;
  return (
    <>
      <input
        type={shown ? "text" : "password"}
        className={`control pr-12 ${className}`}
        {...input}
      />
      <button
        type="button"
        aria-label={shown ? "Hide password" : "Show password"}
        onClick={() => setShown(!shown)}
        className="absolute inset-y-1 right-1 flex w-10 items-center justify-center rounded-lg text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Icon aria-hidden className="size-4" />
      </button>
    </>
  );
}
