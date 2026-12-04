const rows = [
  { label: "recall@8", baseline: "49% →", result: "76%" },
  { label: "top-1 hit", baseline: "21% →", result: "57%" },
  { label: "ablations", baseline: "15" },
];

/** "Terminal / eval readout" card. In Figma it appears only in the mobile hero. */
export function TerminalReadout({ className = "" }: { className?: string }) {
  return (
    <figure
      className={`overflow-hidden rounded-card border border-line bg-surface font-mono ${className}`}
    >
      <figcaption className="flex items-start gap-2 border-b border-line px-5 py-3 text-fg-muted">
        <span className="flex-1 text-micro">terminal / evaluation</span>
        <span aria-hidden className="text-label">
          ↗
        </span>
      </figcaption>
      <div className="flex flex-col gap-[22px] px-[18px] pt-6 pb-7">
        <p className="text-micro text-fg-secondary">
          $ ara eval --testset 80q --papers 8
        </p>
        <dl className="flex flex-col gap-2.5 text-label text-fg-secondary">
          {rows.map(({ label, baseline, result }) => (
            <div key={label} className="flex items-start gap-3">
              <dt className="flex-1">{label}</dt>
              <dd className="whitespace-nowrap">{baseline}</dd>
              {result && (
                <dd className="whitespace-nowrap text-accent">{result}</dd>
              )}
            </div>
          ))}
        </dl>
        <p className="text-micro text-fg-muted">(paired bootstrap)</p>
      </div>
    </figure>
  );
}
