import { FaCode } from "react-icons/fa6";
import { connectorPath, orbitNodes } from "./orbitNodes";

/**
 * Stacked discs, listed outer -> inner (also the paint order: the outermost is laid
 * down first, every next one sits on top). Diameter in % of the box, accent tint in %.
 * Tint grows inward so the centre is the brightest / highest layer.
 */
const layers = [
  { size: 98, tone: 3 },
  { size: 78, tone: 7 },
  { size: 58, tone: 12 },
  { size: 38, tone: 18 },
];

/**
 * Skills graphic: stacked, layered discs (each one sits on top of the previous),
 * a "</>" core and skill cards joined by right-angled lines. Glowing pulses travel
 * from the core into every card. The background discs are static (no ring animation).
 * Pure CSS + SVG (see .orbit-layer / .signal-line / .node-card in globals.css).
 */
export default function TechOrbit() {
  return (
    <div
      role="img"
      aria-label="Skills: React, Next.js, Node.js, Express, PostgreSQL and WordPress"
      className="relative mx-auto aspect-square w-full max-w-[540px]"
    >
      {/* soft glow behind everything */}
      <div
        aria-hidden
        className="absolute inset-[18%] rounded-full bg-accent-deep/30 blur-3xl"
      />

      {/* layered discs */}
      {layers.map(({ size, tone }) => (
        <div
          key={size}
          aria-hidden
          className="orbit-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={
            {
              width: `${size}%`,
              height: `${size}%`,
              "--tone": `${tone}%`,
            } as React.CSSProperties
          }
        />
      ))}

      <svg
        aria-hidden
        viewBox="0 0 100 100"
        fill="none"
        className="absolute inset-0 size-full"
      >
        {/* connectors: faint base line + travelling signal */}
        {orbitNodes.map((node, i) => {
          const d = connectorPath(node);
          return (
            <g key={node.id} className="text-accent">
              <path
                d={d}
                strokeOpacity={0.3}
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={d}
                className="signal-line"
                pathLength={100}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                style={{ "--delay": `-${i * 0.7}s` } as React.CSSProperties}
              />
            </g>
          );
        })}
      </svg>

      {/* core */}
      <div className="core-glow absolute left-1/2 top-1/2 flex aspect-square w-[18%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-accent/40 bg-surface">
        <FaCode className="size-[46%] text-accent" />
      </div>

      {/* skill cards */}
      {orbitNodes.map(({ id, label, Icon, x, y }, i) => (
        <div
          key={id}
          title={label}
          className="node-card absolute flex aspect-square w-[15%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-surface"
          style={
            { left: `${x}%`, top: `${y}%`, "--delay": `-${i * 0.7}s` } as React.CSSProperties
          }
        >
          <Icon className="size-[48%] text-foreground" />
        </div>
      ))}
    </div>
  );
}
