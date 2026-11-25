/** Large outlined "</>" mark that sits behind the portrait. Decorative only. */
export default function CodeGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 400"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M135 90 30 200l105 110" />
      <path d="M265 90l105 110-105 110" />
      <path d="M228 55 172 345" />
    </svg>
  );
}
