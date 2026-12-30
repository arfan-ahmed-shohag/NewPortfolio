const stroke = {
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

type LogoMarkProps = {
  className?: string;
  /** light colours for the dark navbar */
  onDark?: boolean;
};

/**
 * Brand mark "<A>": Arfan's initial inside code brackets, echoing the </> motif used
 * across the site. The brackets open a little when the logo (`group`) is hovered.
 */
export default function LogoMark({ className = "", onDark = false }: LogoMarkProps) {
  const bracket = onDark ? "stroke-accent-soft" : "stroke-accent";

  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className}>
      <path
        {...stroke}
        d="M11.5 15.5 5 24l6.5 8.5"
        strokeWidth="3.8"
        className={`${bracket} transition-transform duration-300 group-hover:-translate-x-0.5`}
      />
      <path
        {...stroke}
        d="M36.5 15.5 43 24l-6.5 8.5"
        strokeWidth="3.8"
        className={`${bracket} transition-transform duration-300 group-hover:translate-x-0.5`}
      />
      <path
        {...stroke}
        d="M17.5 35.5 24 12.5l6.5 23M20.6 27.5h6.8"
        strokeWidth="4.2"
        className={onDark ? "stroke-background" : "stroke-foreground"}
      />
    </svg>
  );
}
