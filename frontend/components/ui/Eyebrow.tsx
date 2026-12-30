type EyebrowProps = {
  children: React.ReactNode;
  /** a line on both sides, above a centered heading */
  centered?: boolean;
};

const line = <span aria-hidden className="h-px w-9 bg-accent" />;

/** Small label with a short line in front, above a heading. */
export default function Eyebrow({ children, centered = false }: EyebrowProps) {
  return (
    <span className="flex items-center gap-4 text-[13px] font-medium uppercase tracking-[0.12em] text-accent">
      {line}
      {children}
      {centered && line}
    </span>
  );
}
