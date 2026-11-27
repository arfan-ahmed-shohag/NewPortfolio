/** Italic serif mint word used inside headings. */
export default function Em({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-serif font-normal normal-case italic text-accent">{children}</span>
  );
}
