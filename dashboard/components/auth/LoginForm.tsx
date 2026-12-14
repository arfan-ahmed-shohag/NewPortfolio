"use client";

import { useActionState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa6";
import { login } from "@/lib/actions/auth";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import Notice from "@/components/ui/Notice";
import PasswordInput from "./PasswordInput";

const iconClasses =
  "pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {
    error: "",
    email: "",
  });

  return (
    <form action={action} className="grid gap-5">
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="Email" htmlFor="email">
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="you@example.com"
            required
            defaultValue={state.email}
            className="control pl-11"
          />
          <FaEnvelope aria-hidden className={iconClasses} />
        </div>
      </Field>
      <Field label="Password" htmlFor="password">
        <div className="relative">
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="Your password"
            required
            className="pl-11"
          />
          <FaLock aria-hidden className={iconClasses} />
        </div>
      </Field>
      <Button type="submit" disabled={pending} className="mt-1">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
