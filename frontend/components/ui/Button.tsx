import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import type { ComponentProps } from "react";

type Variant = "primary" | "ghost" | "light";
type Size = "sm" | "md";

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap text-[15px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "rounded-lg border border-accent bg-accent text-background hover:border-accent-deep hover:bg-accent-deep",
  ghost: "rounded-lg border border-foreground/25 text-foreground hover:border-accent hover:text-accent",
  // on the dark navbar
  light: "rounded-full bg-background text-foreground hover:bg-accent-soft",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2",
  md: "px-5 py-3",
};

/** Class string for anything that must look like a Button (e.g. a form `<button>`). */
export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export default function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const href = typeof props.href === "string" ? props.href : null;
  // links to other sites (e.g. WhatsApp) open in a new tab
  const external = href?.startsWith("http") ?? false;
  const classes = `${buttonClasses(variant, size)} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <FaArrowRight aria-hidden className="size-3" />}
    </>
  );

  // files (e.g. the CV) and mail links are plain links: <Link> would prefetch them as pages
  if (href && (/^mailto:/.test(href) || (!external && /\.[a-z0-9]+$/i.test(href)))) {
    return (
      <a href={href} download={props.download} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {content}
    </Link>
  );
}
