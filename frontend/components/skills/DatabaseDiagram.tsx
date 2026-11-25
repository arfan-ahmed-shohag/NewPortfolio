import { FaDatabase } from "react-icons/fa6";
import { SiMongodb, SiPostgresql, SiPrisma } from "react-icons/si";
import ToolTile from "./ToolTile";

/** Stacked static discs, outer -> inner (diameter %, accent tint %). */
const layers = [
  { size: 98, tone: 3 },
  { size: 74, tone: 8 },
  { size: 50, tone: 14 },
];

/** Satellites sit on the discs' edges (centre-based %, box is square). */
const satellites = [
  { id: "mongo", Icon: SiMongodb, label: "MongoDB", x: 81.5, y: 12.5 },
  { id: "postgres", Icon: SiPostgresql, label: "PostgreSQL", x: 15.2, y: 62.7 },
  { id: "prisma", Icon: SiPrisma, label: "Prisma", x: 73, y: 66 },
];

export default function DatabaseDiagram() {
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[220px]">
      {layers.map(({ size, tone }) => (
        <div
          key={size}
          className="orbit-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={
            { width: `${size}%`, height: `${size}%`, "--tone": `${tone}%` } as React.CSSProperties
          }
        />
      ))}

      <ToolTile
        Icon={FaDatabase}
        accent
        className="absolute left-1/2 top-1/2 w-[26%] -translate-x-1/2 -translate-y-1/2"
      />

      {satellites.map(({ id, Icon, label, x, y }) => (
        <ToolTile
          key={id}
          Icon={Icon}
          label={label}
          className="absolute w-[17%] -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${x}%`, top: `${y}%` }}
        />
      ))}
    </div>
  );
}
