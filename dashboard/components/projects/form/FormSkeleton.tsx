export default function FormSkeleton() {
  return (
    <div
      aria-hidden
      className="grid gap-6 xl:grid-cols-[210px_minmax(0,1fr)]"
    >
      <div className="skeleton h-[260px] max-xl:hidden" />
      <div className="skeleton h-[640px]" />
    </div>
  );
}
