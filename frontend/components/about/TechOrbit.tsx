import { FaCode } from "react-icons/fa6";
import { connectorPath, orbitNodes } from "./orbitNodes";
import SignalPulses, { NODE_STAGGER } from "./SignalPulses";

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
 * Pure CSS + SVG (see .orbit-layer / .signal-dash / .node-card in globals.css).
 */

/** a glow behind the core or a card: a round .soft-glow in the accent colour */
const halo =
  "soft-glow absolute aspect-square -translate-x-1/2 -translate-y-1/2 [--glow-color:var(--accent)]";

export default function TechOrbit() {
  return (
    <div
      role="img"
      aria-label="Skills: React, Next.js, Node.js, Express, PostgreSQL and WordPress"
      className="tech-orbit @container relative mx-auto aspect-square w-full max-w-[540px]"
    >
      {/* soft glow behind everything */}
      <div
        aria-hidden
        className="soft-glow absolute inset-[6%] [--glow:30%]"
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
        {/* connectors (faint lines); the travelling pulses are <SignalPulses /> */}
        {orbitNodes.map((node) => (
          <path
            key={node.id}
            d={connectorPath(node)}
            className="text-accent"
            strokeOpacity={0.3}
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <SignalPulses />

      {/* glow behind the core: a steady one and a stronger one that breathes */}
      <div aria-hidden className={`${halo} left-1/2 top-1/2 w-[calc(18%+28px)] [--glow:50%]`} />
      <div
        aria-hidden
        className={`core-pulse ${halo} left-1/2 top-1/2 w-[calc(18%+52px)] [--glow:80%]`}
      />

      {/* core */}
      <div className="absolute left-1/2 top-1/2 flex aspect-square w-[18%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-accent/40 bg-surface">
        <FaCode aria-hidden className="size-[46%] text-accent" />
      </div>

      {/* glow behind each skill card, lit together with the card's rim */}
      {orbitNodes.map(({ id, x, y }, i) => (
        <span
          key={id}
          aria-hidden
          className={`node-halo ${halo} w-[calc(15%+30px)] [--glow:75%]`}
          style={
            { left: `${x}%`, top: `${y}%`, "--delay": `-${i * NODE_STAGGER}s` } as React.CSSProperties
          }
        />
      ))}

      {/* skill cards */}
      {orbitNodes.map(({ id, label, Icon, x, y }, i) => (
        <div
          key={id}
          title={label}
          className="node-card absolute flex aspect-square w-[15%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-surface"
          style={
            { left: `${x}%`, top: `${y}%`, "--delay": `-${i * NODE_STAGGER}s` } as React.CSSProperties
          }
        >
          <Icon aria-hidden className="size-[48%] text-foreground" />
        </div>
      ))}
    </div>
  );
}
