export default function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent/40 bg-accent/5 px-4 py-1 text-[13px] font-medium text-accent">
      {children}
    </span>
  );
}
