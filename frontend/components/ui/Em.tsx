/** Italic teal words that end a heading. */
export default function Em({ children }: { children: React.ReactNode }) {
  return <em className="font-serif font-normal italic text-accent">{children}</em>;
}
