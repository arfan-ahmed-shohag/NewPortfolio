/**
 * Static wavy "terrain" grid behind the projects hero: straight verticals, wavy
 * horizontals with dots on the intersections and one glowing line. Pure maths
 * (no randomness), so it renders the same on server and client.
 */
const WIDTH = 1600;
const HEIGHT = 640;
const COL_GAP = 80;
const ROW_GAP = 52;
const GLOW_ROW = 11;

const columns = Array.from({ length: WIDTH / COL_GAP + 1 }, (_, i) => i * COL_GAP);
const rows = Array.from({ length: Math.floor(HEIGHT / ROW_GAP) + 2 }, (_, j) => j);

/** Height of horizontal line `row` at position `x`. */
const waveY = (x: number, row: number) =>
  row * ROW_GAP + 22 * Math.sin(x / 230 + row * 0.32);

const horizontal = (row: number) =>
  Array.from({ length: WIDTH / 20 + 1 }, (_, k) => {
    const x = k * 20;
    return `${k === 0 ? "M" : "L"}${x} ${waveY(x, row).toFixed(1)}`;
  }).join(" ");

export default function ProjectsHeroBackdrop() {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className="pointer-events-none absolute inset-0 -z-10 size-full text-accent [mask-image:radial-gradient(ellipse_85%_80%_at_55%_45%,black_30%,transparent_95%)]"
    >
      <g stroke="currentColor" strokeOpacity={0.1}>
        {columns.map((x) => (
          <path key={x} d={`M${x} 0V${HEIGHT}`} />
        ))}
        {rows.map((row) => (
          <path key={row} d={horizontal(row)} />
        ))}
      </g>

      <g fill="currentColor" fillOpacity={0.4}>
        {rows.flatMap((row) =>
          columns.map((x) => (
            <circle key={`${x}-${row}`} cx={x} cy={waveY(x, row).toFixed(1)} r={1.4} />
          )),
        )}
      </g>

      {/* highlighted contour */}
      <path
        d={horizontal(GLOW_ROW)}
        stroke="currentColor"
        strokeOpacity={0.55}
        strokeWidth={1.5}
        className="drop-shadow-[0_0_8px_var(--accent)]"
      />
    </svg>
  );
}
