import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "ghost" | "danger";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control border text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "border-transparent bg-accent text-background hover:border-accent/50 hover:bg-accent-deep hover:text-foreground",
  ghost:
    "border-border text-foreground hover:border-accent/60 hover:bg-accent/5 hover:text-accent",
  danger: "border-danger/40 text-danger hover:border-danger hover:bg-danger/10",
};

type Look = {
  variant?: Variant;
  /** Square, for an icon alone (give it an `aria-label`). */
  icon?: boolean;
};

const classes = ({ variant = "primary", icon }: Look, className: string) =>
  `${base} ${variants[variant]} ${icon ? "size-10 shrink-0" : "min-h-11 px-5 py-2"} ${className}`;

export default function Button({
  variant,
  icon,
  type = "button",
  className = "",
  ...props
}: ComponentProps<"button"> & Look) {
  return (
    <button
      type={type}
      className={classes({ variant, icon }, className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  icon,
  className = "",
  ...props
}: ComponentProps<typeof Link> & Look) {
  return (
    <Link className={classes({ variant, icon }, className)} {...props} />
  );
}
