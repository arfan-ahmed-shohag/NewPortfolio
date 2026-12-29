"use client";

import { useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "w-full rounded-lg border border-foreground/25 bg-background px-4 py-3 text-[16px] text-foreground placeholder:text-muted/80 transition-colors duration-200 focus:border-accent focus:outline-2 focus:outline-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setError(json.error ?? "Something went wrong. Please try again.");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-[15px] font-medium">
          Your name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Your full name"
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2 text-[15px] font-medium">
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-[15px] font-medium">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={6}
          placeholder="Tell me about the role or project"
          className={`${fieldClass} resize-y`}
        />
      </label>

      {/* honeypot: hidden from people, bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClasses("primary", "md")}
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>

        <p role="status" aria-live="polite" className="text-[14px]">
          {status === "success" && (
            <span className="text-accent">Thanks! Your message is on its way. I&apos;ll reply soon.</span>
          )}
          {status === "error" && (
            <span className="text-foreground/90">
              {error}{" "}
              <a href={`mailto:${site.contact.email}`} className="text-accent underline underline-offset-4">
                {site.contact.email}
              </a>
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
