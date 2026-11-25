export default function AvailabilityBadge() {
  return (
    <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] text-muted">
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
      </span>
      Available for freelance &amp; remote work
    </div>
  );
}
