import { FaPlus } from "react-icons/fa6";

type FaqItemProps = {
  id: string;
  number: number;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
};

const easing = "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/**
 * One accordion row. The height animates with grid-template-rows 0fr -> 1fr, which is
 * smooth in every modern browser (no JS measuring); the text fades and slides with it.
 */
export default function FaqItem({
  id,
  number,
  question,
  answer,
  open,
  onToggle,
}: FaqItemProps) {
  return (
    <div
      className={`reveal rounded-2xl border bg-linear-to-b from-surface/80 to-background/70 transition-[border-color,box-shadow] ${easing} ${
        open
          ? "border-accent/45 shadow-[0_0_32px_-14px_var(--accent)]"
          : "border-foreground/10 hover:border-accent/35"
      }`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center gap-4 rounded-2xl p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-6"
        >
          <span
            className={`font-display text-[22px] font-semibold leading-none transition-colors ${easing} ${
              open ? "text-accent" : "text-accent/60"
            }`}
          >
            {String(number).padStart(2, "0")}
          </span>
          <span className="flex-1 text-[17px] font-semibold leading-snug">{question}</span>
          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-accent/40 transition-[transform,background-color,color] ${easing} ${
              open ? "rotate-[135deg] bg-accent text-background" : "bg-accent/10 text-accent"
            }`}
          >
            <FaPlus className="size-3.5" />
          </span>
        </button>
      </h3>

      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        inert={!open}
        className={`grid transition-[grid-template-rows] ${easing} ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p
            className={`px-5 pb-6 text-[15px] leading-relaxed text-muted transition-[opacity,transform] sm:px-6 sm:pl-[68px] ${easing} ${
              open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
            }`}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
