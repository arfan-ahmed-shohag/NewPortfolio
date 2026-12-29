/** Small uppercase category above a project's title. */
export default function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-accent">{children}</p>
  );
}
