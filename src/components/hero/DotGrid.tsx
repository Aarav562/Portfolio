type DotGridProps = {
  className?: string;
};

const COLS = 28;
const ROWS = 17;
const GAP = 20;
const PAD = 10;
const WIDTH = PAD * 2 + GAP * (COLS - 1);
const HEIGHT = PAD * 2 + GAP * (ROWS - 1);

/** Lattice cell of the highlighted "query" dot, and its nearest neighbours relative to it. */
const QUERY = { col: 16, row: 8 };
const NEIGHBOURS = [
  [-3, -2],
  [2, -3],
  [4, 1],
  [-2, 3],
  [1, 4],
] as const;
const RING_RADIUS = 5.2 * GAP;

const point = (col: number, row: number) => ({
  x: PAD + col * GAP,
  y: PAD + row * GAP,
});

const query = point(QUERY.col, QUERY.row);
const neighbours = NEIGHBOURS.map(([dc, dr]) =>
  point(QUERY.col + dc, QUERY.row + dr),
);
const highlighted = new Set(
  [[0, 0], ...NEIGHBOURS].map(
    ([dc, dr]) => `${QUERY.col + dc}:${QUERY.row + dr}`,
  ),
);

/** Muted lattice dots, brightest around the query point and fading to nothing at the edges. */
const dots: { x: number; y: number; opacity: number }[] = [];
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLS; col++) {
    if (highlighted.has(`${col}:${row}`)) continue;
    const { x, y } = point(col, row);
    const dx = (x - query.x) / (WIDTH * 0.55);
    const dy = (y - query.y) / (HEIGHT * 0.6);
    const falloff = Math.max(0, 1 - Math.hypot(dx, dy));
    const opacity = Math.round(falloff ** 1.3 * 0.9 * 1000) / 1000;
    if (opacity >= 0.03) dots.push({ x, y, opacity });
  }
}

/**
 * Decorative dot field behind the hero, to the right of the name.
 * A fading lattice of muted dots with one accent "query" point linked to its
 * nearest neighbours inside a dotted ring, a quiet nod to retrieval.
 * Rendered once at build time as static SVG; the pulse respects reduced motion.
 */
export function DotGrid({ className = "" }: DotGridProps) {
  return (
    <svg
      aria-hidden
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={`pointer-events-none ${className}`}
    >
      {dots.map(({ x, y, opacity }) => (
        <circle
          key={`${x}:${y}`}
          cx={x}
          cy={y}
          r={1.4}
          className="fill-fg-muted"
          opacity={opacity}
        />
      ))}

      <circle
        cx={query.x}
        cy={query.y}
        r={RING_RADIUS}
        fill="none"
        className="stroke-accent"
        strokeOpacity={0.35}
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeDasharray="0 7"
      />

      {neighbours.map(({ x, y }) => (
        <line
          key={`l${x}:${y}`}
          x1={query.x}
          y1={query.y}
          x2={x}
          y2={y}
          className="stroke-accent"
          strokeOpacity={0.22}
          strokeWidth={1}
        />
      ))}

      {neighbours.map(({ x, y }) => (
        <circle
          key={`n${x}:${y}`}
          cx={x}
          cy={y}
          r={2}
          className="fill-accent"
          opacity={0.75}
        />
      ))}

      <circle
        cx={query.x}
        cy={query.y}
        r={10}
        className="fill-accent [transform-box:fill-box] origin-center motion-safe:animate-ping"
        opacity={0.12}
      />
      <circle cx={query.x} cy={query.y} r={3} className="fill-accent" />
    </svg>
  );
}
