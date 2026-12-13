import type { IconType } from "react-icons";
import {
  SiExpress,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiWordpress,
} from "react-icons/si";

export type OrbitNode = {
  id: string;
  label: string;
  Icon: IconType;
  /** card centre, in % of the orbit box (0-100) */
  x: number;
  y: number;
  /** how the connector leaves the core: vertical-first or horizontal-first */
  route: "v" | "h";
};

export const orbitNodes: OrbitNode[] = [
  { id: "react", label: "React", Icon: SiReact, x: 20, y: 20, route: "v" },
  { id: "express", label: "Express", Icon: SiExpress, x: 64, y: 8, route: "v" },
  { id: "next", label: "Next.js", Icon: SiNextdotjs, x: 88, y: 38, route: "h" },
  { id: "node", label: "Node.js", Icon: SiNodedotjs, x: 82, y: 78, route: "h" },
  { id: "wordpress", label: "WordPress", Icon: SiWordpress, x: 50, y: 90, route: "v" },
  { id: "postgres", label: "PostgreSQL", Icon: SiPostgresql, x: 14, y: 70, route: "h" },
];

/** Corner points of the right-angled connector from the core (50,50) to a node. */
function connectorPoints({ x, y, route }: OrbitNode): [number, number][] {
  if (route === "v") {
    const midY = 50 + (y - 50) * 0.5;
    return [[50, 50], [50, midY], [x, midY], [x, y]];
  }
  const midX = 50 + (x - 50) * 0.5;
  return [[50, 50], [midX, 50], [midX, y], [x, y]];
}

/** Right-angled connector from the core (50,50) to a node, as an SVG path. */
export function connectorPath(node: OrbitNode) {
  const [start, ...rest] = connectorPoints(node);
  return `M${start.join(" ")} ${rest.map((point) => `L${point.join(" ")}`).join(" ")}`;
}

/** one full trip of a pulse from the core to a card, in seconds */
export const SIGNAL_TRIP = 6.4;
/** two pulses ride every line, this far apart (= the node glow period in globals.css) */
export const SIGNAL_GAP = SIGNAL_TRIP / 2;
/** pulse length as a share of its line */
const DASH = 0.08;
/** where in its node-glow cycle a card lights up (16% of 3.2s, see .node-card) */
const GLOW_PEAK = 0.16 * SIGNAL_GAP;

export type SignalSegment = {
  /** start point and length in % of the orbit box, direction in degrees */
  x: number;
  y: number;
  length: number;
  angle: number;
  /** pulse travel inside this segment (translate X, in % of the box) */
  from: number;
  to: number;
};

/**
 * Straight pieces of a connector for the travelling pulse. Every piece moves its own
 * pulse across the same timeline (head = distance along the whole line), so together
 * they read as one pulse turning the corners. Only `translate` animates: GPU-only.
 */
export function signalSegments(node: OrbitNode): SignalSegment[] {
  const points = connectorPoints(node);
  const pieces = points.slice(1).map((end, i) => {
    const [x, y] = points[i];
    const dx = end[0] - x;
    const dy = end[1] - y;
    return { x, y, length: Math.hypot(dx, dy), angle: (Math.atan2(dy, dx) * 180) / Math.PI };
  });
  const total = pieces.reduce((sum, piece) => sum + piece.length, 0);
  const dash = total * DASH;

  let offset = 0;
  return pieces.map((piece) => {
    const segment = { ...piece, from: -offset - dash, to: total - offset };
    offset += piece.length;
    return segment;
  });
}

/** pulse length of a node's line, in % of the box */
export function signalDash(node: OrbitNode) {
  return signalSegments(node).reduce((sum, s) => sum + s.length, 0) * DASH;
}

/**
 * Animation delay so a pulse reaches the card exactly when that card's glow peaks
 * (the card glow is delayed by `glowDelay`, a negative number of seconds).
 */
export function signalDelay(glowDelay: number) {
  // the head reaches the card at this point of a trip (it starts one dash early)
  const arrival = SIGNAL_TRIP / (1 + DASH);
  return GLOW_PEAK + glowDelay - arrival;
}
