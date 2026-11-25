import type { IconType } from "react-icons";
import ToolTile from "./ToolTile";

type TileProps = { Icon: IconType; label: string };

type FlowRowProps = {
  left: TileProps;
  center: TileProps;
  right: TileProps;
};

/** A thin mint line with a dot at each end; `towardCentre` fades it out on the far side. */
function Connector({ fadeToLeft }: { fadeToLeft: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative h-px flex-1 ${
        fadeToLeft
          ? "bg-linear-to-r from-accent/15 to-accent/70"
          : "bg-linear-to-r from-accent/70 to-accent/15"
      }`}
    >
      <span
        className={`absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-accent/80 shadow-[0_0_8px_var(--accent)] ${
          fadeToLeft ? "right-0" : "left-0"
        }`}
      />
      <span
        className={`absolute top-1/2 size-1 -translate-y-1/2 rounded-full bg-accent/40 ${
          fadeToLeft ? "left-0" : "right-0"
        }`}
      />
    </span>
  );
}

/** Three tiles in a row joined by thin lines, the centre tile is highlighted. Static. */
export default function FlowRow({ left, center, right }: FlowRowProps) {
  return (
    <div className="mx-auto flex w-full max-w-[340px] items-center">
      <ToolTile {...left} className="w-16 shrink-0" />
      <Connector fadeToLeft />
      <ToolTile {...center} accent className="w-20 shrink-0" />
      <Connector fadeToLeft={false} />
      <ToolTile {...right} className="w-16 shrink-0" />
    </div>
  );
}
