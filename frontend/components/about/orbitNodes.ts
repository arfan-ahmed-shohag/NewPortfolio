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

/** Right-angled connector from the core (50,50) to a node. */
export function connectorPath({ x, y, route }: OrbitNode) {
  if (route === "v") {
    const midY = 50 + (y - 50) * 0.5;
    return `M50 50 V${midY} H${x} V${y}`;
  }
  const midX = 50 + (x - 50) * 0.5;
  return `M50 50 H${midX} V${y} H${x}`;
}
