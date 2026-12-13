import {
  SIGNAL_GAP,
  SIGNAL_TRIP,
  orbitNodes,
  signalDash,
  signalDelay,
  signalSegments,
} from "./orbitNodes";

/** delay between the cards' glows (matches the node cards in TechOrbit) */
export const NODE_STAGGER = 0.7;

/**
 * Glowing pulses running from the core into every card. Each straight piece of a line
 * is a clipped strip with its own pulse; they share one timeline, so a pulse turns the
 * corners. Only `translate` animates (.signal-dash in globals.css), which the GPU runs
 * without repainting; sizes use container units of the orbit box (`@container`).
 */
export default function SignalPulses() {
  return (
    <div aria-hidden className="absolute inset-0 text-accent">
      {orbitNodes.map((node, i) => {
        const dash = signalDash(node);
        const delay = signalDelay(-i * NODE_STAGGER);
        return signalSegments(node).map((segment, s) => (
          <div
            key={`${node.id}-${s}`}
            className="signal-strip"
            style={{
              left: `${segment.x}cqw`,
              top: `${segment.y}cqw`,
              width: `${segment.length}cqw`,
              rotate: `${segment.angle}deg`,
            }}
          >
            {[0, 1].map((pulse) => (
              <span
                key={pulse}
                className="signal-dash"
                style={
                  {
                    width: `${dash}cqw`,
                    "--from": `${segment.from}cqw`,
                    "--to": `${segment.to}cqw`,
                    animationDuration: `${SIGNAL_TRIP}s`,
                    animationDelay: `${delay - pulse * SIGNAL_GAP}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        ));
      })}
    </div>
  );
}
