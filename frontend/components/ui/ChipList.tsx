/** Row of small pill chips. Put it inside a parent with the `group` class for the hover tint. */
export default function ChipList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-background/40 px-2.5 py-1 text-[13px] text-muted transition-colors group-hover:border-accent/25"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
