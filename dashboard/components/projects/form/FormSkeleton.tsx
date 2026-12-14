export default function FormSkeleton() {
  return (
    <div
      aria-hidden
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"
    >
      <div className="skeleton h-[560px]" />
      <div className="skeleton h-[420px]" />
    </div>
  );
}
