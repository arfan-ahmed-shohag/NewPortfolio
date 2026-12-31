type FactListProps = {
  facts: { label: string; value: string }[];
};

/** Short facts in one ruled row (two columns on phones). */
export default function FactList({ facts }: FactListProps) {
  return (
    <dl className="grid w-full grid-cols-2 gap-6 border-t border-border pt-7 lg:grid-cols-4">
      {facts.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="text-[14px] text-accent">{label}</dt>
          <dd className="text-[16px] font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
