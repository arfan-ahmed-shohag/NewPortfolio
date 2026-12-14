import type { ComponentProps } from "react";

/** A checkbox that looks like a switch. */
export default function Switch({
  label,
  hint,
  ...input
}: Omit<ComponentProps<"input">, "type"> & { label: string; hint: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-box border border-border bg-background/60 px-4 py-3.5">
      <span>
        <span className="block text-[15px] font-medium">{label}</span>
        <span className="block text-[13px] text-muted">{hint}</span>
      </span>
      <input type="checkbox" className="peer sr-only" {...input} />
      <span
        aria-hidden
        className="relative h-6 w-11 shrink-0 rounded-lg border border-border bg-surface transition-colors peer-checked:border-accent peer-checked:bg-accent-deep peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent after:absolute after:top-[3px] after:left-[3px] after:size-4 after:rounded-[5px] after:bg-muted after:transition-transform peer-checked:after:translate-x-5 peer-checked:after:bg-foreground"
      />
    </label>
  );
}
