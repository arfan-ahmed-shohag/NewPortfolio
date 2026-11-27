import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import type { ComponentProps } from "react";

type Variant = "primary" | "ghost";
type Size = "sm" | "md";

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-lg text-[15px] font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-background border border-transparent hover:border-accent/50 hover:bg-accent-deep hover:text-foreground",
  ghost:
    "border border-border text-foreground hover:border-accent/60 hover:bg-accent/5 hover:text-accent",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2",
  md: "px-5 py-2.5",
};

/** Class string for anything that must look like a Button (e.g. a form `<button>`). */
export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export default function Button({
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
  children,
  ...props
}: ButtonProps) {
  // links to other sites (e.g. WhatsApp) open in a new tab
  const external = typeof props.href === "string" && props.href.startsWith("http");

  return (
    <Link
      className={`${buttonClasses(variant, size)} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {arrow && (
        <FaArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}
