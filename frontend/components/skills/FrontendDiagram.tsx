import {
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaCode } from "react-icons/fa6";
import ToolTile from "./ToolTile";

/** Diagram coordinate space (same as the SVG viewBox). */
const W = 300;
const H = 130;
const TILE = 40;
const CORE = { x: 150, y: 92, size: 48 };

type Node = {
  id: string;
  Icon: typeof SiReact;
  label: string;
  x: number;
  y: number;
  /** connector from the core edge to the tile edge */
  path: string;
  from: [number, number];
  to: [number, number];
};

const nodes: Node[] = [
  { id: "tailwind", Icon: SiTailwindcss, label: "Tailwind CSS", x: 90, y: 28, path: "M138 68 V58 H90 V48", from: [138, 68], to: [90, 48] },
  { id: "react", Icon: SiReact, label: "React", x: 150, y: 28, path: "M150 68 V48", from: [150, 68], to: [150, 48] },
  { id: "next", Icon: SiNextdotjs, label: "Next.js", x: 210, y: 28, path: "M162 68 V58 H210 V48", from: [162, 68], to: [210, 48] },
  { id: "js", Icon: SiJavascript, label: "JavaScript", x: 40, y: 92, path: "M126 92 H60", from: [126, 92], to: [60, 92] },
  { id: "ts", Icon: SiTypescript, label: "TypeScript", x: 260, y: 92, path: "M174 92 H240", from: [174, 92], to: [240, 92] },
];

const pct = (v: number, total: number) => `${(v / total) * 100}%`;

/** Static diagram: a highlighted `</>` core joined to five tech tiles. */
export default function FrontendDiagram() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[300/130] w-full max-w-[480px]"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        className="absolute inset-0 size-full text-accent"
      >
        {nodes.map((n) => (
          <g key={n.id}>
            {/* soft glow under the line */}
            <path
              d={n.path}
              stroke="currentColor"
              strokeOpacity={0.12}
              strokeWidth={5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d={n.path}
              stroke="currentColor"
              strokeOpacity={0.6}
              strokeWidth={1}
              strokeLinejoin="round"
            />
            <circle cx={n.from[0]} cy={n.from[1]} r={2} fill="currentColor" fillOpacity={0.9} />
            <circle cx={n.to[0]} cy={n.to[1]} r={1.5} fill="currentColor" fillOpacity={0.45} />
          </g>
        ))}
      </svg>

      {nodes.map(({ id, Icon, label, x, y }) => (
        <ToolTile
          key={id}
          Icon={Icon}
          label={label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: pct(x, W), top: pct(y, H), width: pct(TILE, W) }}
        />
      ))}

      <ToolTile
        Icon={FaCode}
        accent
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: pct(CORE.x, W), top: pct(CORE.y, H), width: pct(CORE.size, W) }}
      />
    </div>
  );
}
