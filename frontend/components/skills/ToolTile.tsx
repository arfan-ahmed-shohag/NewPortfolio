import type { IconType } from "react-icons";

type ToolTileProps = {
  Icon: IconType;
  label?: string;
  accent?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** Raised glassy square tile holding one tech icon. Size comes from className/style. */
export default function ToolTile({
  Icon,
  label,
  accent = false,
  className = "",
  style,
}: ToolTileProps) {
  return (
    <div
      role="img"
      aria-label={label}
      title={label}
      style={style}
      className={`tool-tile ${accent ? "tool-tile-accent" : ""} flex aspect-square items-center justify-center rounded-[22%] ${className}`}
    >
      <Icon
        aria-hidden
        className={`size-[44%] ${
          accent
            ? "text-accent drop-shadow-[0_0_8px_var(--accent)]"
            : "text-foreground/90"
        }`}
      />
    </div>
  );
}
