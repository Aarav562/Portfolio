/** Recall@8 after each adopted change, from ARA's eval/results/improvement_report.md (E0 to E8). */
const steps = [
  { label: "First version", recall: 49.3 },
  { label: "Clean PDF text", recall: 55.0 },
  { label: "bge-m3 embeddings", recall: 63.6 },
  { label: "MMR search, since replaced by fusion", recall: 68.6 },
  { label: "BM25 and dense fusion", recall: 70.0 },
  { label: "Cross-encoder reranker", recall: 70.7 },
  { label: "Paper and section title on every chunk", recall: 76.4 },
];

/** The bars share one zero-based scale that ends a little past the last value. */
const SCALE = 80;
const width = (value: number) => `${(value / SCALE) * 100}%`;

/**
 * Cumulative bar chart: the gray part is what the pipeline already had, the accent part is what the change added.
 * Every value is printed, so it reads as a list without the bars.
 */
export function RecallSteps() {
  return (
    <figure className="flex flex-col gap-5">
      <figcaption className="flex flex-col gap-1">
        <span className="font-medium text-fg">What each change added to Recall@8</span>
        <span className="flex flex-wrap gap-x-5 text-note text-fg-secondary">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-2 w-4 rounded-xs bg-fg-muted" />
            already there
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-2 w-4 rounded-xs bg-accent" />
            added by the change
          </span>
        </span>
      </figcaption>

      <ol className="flex flex-col gap-3.5">
        {steps.map(({ label, recall }, i) => {
          const before = i === 0 ? recall : steps[i - 1].recall;
          return (
            <li key={label} className="flex flex-col gap-1.5">
              <span className="flex items-baseline justify-between gap-4 text-note">
                <span className="text-fg-soft">{label}</span>
                <span className="text-fg tabular-nums">{recall.toFixed(1)}%</span>
              </span>
              <span aria-hidden className="flex h-2 gap-0.5">
                <span
                  className={`bar-in h-full bg-fg-muted ${i === 0 ? "rounded-r-sm" : ""}`}
                  style={{ width: width(before), transitionDelay: `${i * 160}ms` }}
                />
                {i > 0 && (
                  <span
                    className="bar-in h-full min-w-1 rounded-r-sm bg-accent"
                    style={{ width: width(recall - before), transitionDelay: `${i * 160 + 420}ms` }}
                  />
                )}
              </span>
            </li>
          );
        })}
      </ol>

      <p className="text-note text-fg-secondary">
        80 questions over 8 arXiv papers, November 2026. The right passage came first
        57% of the time, up from 21%. Answer correctness moved from 57% to 61%, which
        is not statistically significant.
      </p>
    </figure>
  );
}
