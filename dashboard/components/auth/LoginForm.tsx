"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/auth";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import Notice from "@/components/ui/Notice";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {
    error: "",
    email: "",
  });

  return (
    <form action={action} className="flex flex-col gap-5">
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="Email" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state.email}
          className="control"
        />
      </Field>
      <Field label="Password" htmlFor="password">
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="control"
        />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
