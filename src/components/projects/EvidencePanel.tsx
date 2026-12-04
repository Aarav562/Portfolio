export type Metric = {
  value: string;
  label: string;
};

type EvidencePanelProps = {
  metrics: Metric[];
  /** Small muted lines under the metrics, e.g. dataset size and footnotes. */
  notes: string[];
};

/**
 * Figma "Evidence panel" on the featured ARA card: a row of accent metrics, then muted footnotes.
 * Values are 25px with an 8px gap on mobile and 30px with a 20px gap on desktop.
 */
export function EvidencePanel({ metrics, notes }: EvidencePanelProps) {
  return (
    <div className="flex flex-col gap-6 font-mono">
      <dl className="flex gap-2 md:gap-5">
        {metrics.map(({ value, label }) => (
          <div key={label} className="flex min-w-0 flex-1 flex-col gap-1">
            {/* <dt> comes first for valid <dl> markup; order-* puts the value on top visually. */}
            <dt className="order-2 text-nano text-fg-secondary">{label}</dt>
            <dd className="order-1 whitespace-nowrap text-metric-sm text-accent md:text-metric">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="text-micro text-fg-muted">
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </div>
  );
}
