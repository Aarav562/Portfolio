import { groups, passages, type Group } from "@/content/passages";
import type { Hit } from "@/lib/search";

/*
 * The hero's dot field. Every bright dot is one passage of this page, grouped by where it sits on the page.
 * A search moves the query dot to the score-weighted middle of its matches and links it to them.
 * Positions inside a group carry no meaning, so the map never claims to show distances between texts.
 */
const GAP = 20;
const WIDTH = 520;
const HEIGHT = 420;

/** Lattice cell of each group's first dot, and where its label goes. */
const layout: Record<Group, { col: number; row: number; label: [col: number, row: number] }> = {
  ARA: { col: 6, row: 5, label: [6, 2.1] },
  "RAG API": { col: 19, row: 5, label: [19, 2.1] },
  Novartis: { col: 21, row: 13, label: [21, 16.6] },
  "Earlier work": { col: 14, row: 16, label: [14.5, 18.1] },
  About: { col: 5, row: 13, label: [5, 17.6] },
};

/** Cells taken one by one as a group fills up. */
const offsets = [
  [0, 0], [2, -1], [-2, 1], [1, 2], [-1, -1], [3, 1], [-3, -1], [-2, 3], [0, -2], [4, -1], [3, 3], [-4, 1], [0, 3],
];

const positions = new Map(
  groups.flatMap((group) =>
    passages
      .filter((p) => p.group === group)
      .map(({ id }, i) => {
        const [dc, dr] = offsets[i];
        const { col, row } = layout[group];
        return [id, { x: (col + dc) * GAP, y: (row + dr) * GAP }] as const;
      }),
  ),
);

type PassageMapProps = {
  hits: Hit[];
  /** Index of the result being pointed at. */
  active: number | null;
  /** Fades the links in. Off for the first render, so the page loads with the map complete. */
  animated: boolean;
  className?: string;
};

export function PassageMap({ hits, active, animated, className = "" }: PassageMapProps) {
  const targets = hits.map(({ passage, score }) => ({ ...positions.get(passage.id)!, score, id: passage.id }));
  const total = targets.reduce((sum, t) => sum + t.score, 0);
  // Whole numbers, so the server and the browser print the same coordinates.
  const query = total
    ? {
        x: Math.round(targets.reduce((sum, t) => sum + t.x * t.score, 0) / total),
        y: Math.round(targets.reduce((sum, t) => sum + t.y * t.score, 0) / total),
      }
    : null;
  // One match sits exactly under the query dot, so step the query aside to keep the link visible.
  if (query && targets.length === 1) {
    query.x += query.x > WIDTH / 2 ? -GAP * 3 : GAP * 3;
    query.y += query.y > HEIGHT / 2 ? -GAP * 2 : GAP * 2;
  }
  const hitIds = new Set(targets.map((t) => t.id));
  const hitGroups = new Set(hits.map((h) => h.passage.group));

  return (
    <svg aria-hidden viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={className}>
      <defs>
        <pattern id="lattice" width={GAP} height={GAP} patternUnits="userSpaceOnUse" x={-GAP / 2} y={-GAP / 2}>
          <circle cx={GAP / 2} cy={GAP / 2} r={1} className="fill-fg-muted" />
        </pattern>
        <radialGradient id="lattice-fade">
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="lattice-mask">
          <rect width={WIDTH} height={HEIGHT} fill="url(#lattice-fade)" />
        </mask>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#lattice)" mask="url(#lattice-mask)" />

      {[...positions].map(([id, { x, y }]) =>
        hitIds.has(id) ? null : <circle key={id} cx={x} cy={y} r={2.5} className="fill-fg-soft" />,
      )}

      {groups.map((group) => {
        const [col, row] = layout[group].label;
        return (
          <text
            key={group}
            x={col * GAP}
            y={row * GAP}
            textAnchor="middle"
            className={`text-[13px] transition-colors duration-300 ${hitGroups.has(group) ? "fill-fg" : "fill-fg-secondary"}`}
          >
            {group}
          </text>
        );
      })}

      {query && (
        <>
          <g key={targets.map((t) => t.id).join()} className={animated ? "map-links" : undefined}>
            {targets.map(({ id, x, y }, i) => (
              <g key={id}>
                <line
                  x1={query.x}
                  y1={query.y}
                  x2={x}
                  y2={y}
                  className="stroke-accent transition-[stroke-opacity]"
                  strokeOpacity={active === i ? 1 : 0.6}
                />
                <circle cx={x} cy={y} r={active === i ? 6 : 4.5} className="fill-accent" />
              </g>
            ))}
          </g>
          <g className="map-query" style={{ transform: `translate(${query.x}px, ${query.y}px)` }}>
            <circle r={8} className="fill-bg stroke-accent" strokeWidth={1.5} />
            <circle r={3} className="fill-accent" />
          </g>
        </>
      )}
    </svg>
  );
}
