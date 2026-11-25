import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
  arrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants = {
  primary:
    "bg-accent text-background border border-transparent hover:border-accent/50 hover:bg-accent-deep hover:text-foreground",
  ghost:
    "border border-border text-foreground hover:border-accent/60 hover:bg-accent/5 hover:text-accent",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
};

export default function Button({
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {arrow && (
        <FaArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}
