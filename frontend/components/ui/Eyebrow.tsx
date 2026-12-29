/** Small label with a short line in front, above a heading. */
export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-[13px] font-medium uppercase tracking-[0.12em] text-accent">
      <span aria-hidden className="h-px w-9 bg-accent" />
      {children}
    </p>
  );
}
