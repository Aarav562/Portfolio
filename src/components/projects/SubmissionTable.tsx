import { InView } from "@/components/ui/InView";

/** Results from the project's README. Held-out is the registry CV score; the gap is training score minus held-out score. */
const submissions = [
  { model: "Simple model", heldOut: "0.626", gap: "0.064", board: "0.71" },
  { model: "Five-model ensemble", heldOut: "0.652", gap: "0.064", board: "0.70" },
  { model: "Ensemble, registry only", heldOut: "0.652", gap: "0.064", board: "0.70" },
  { model: "PCA and Cox (current)", heldOut: "0.650", gap: "0.015", board: "0.70" },
];

export function SubmissionTable() {
  return (
    <figure className="flex flex-col gap-3">
      <InView>
        <table className="w-full text-left text-note tabular-nums">
          <thead className="text-fg-secondary">
            <tr className="border-b border-line-strong align-bottom">
              <th scope="col" className="pb-2.5 font-normal">Submission</th>
              <th scope="col" className="pb-2.5 pl-3 text-right font-normal whitespace-nowrap">Held-out</th>
              <th scope="col" className="pb-2.5 pl-3 text-right font-normal">Gap</th>
              <th scope="col" className="pb-2.5 pl-3 text-right font-normal">Public</th>
            </tr>
          </thead>
          <tbody className="text-fg-soft">
            {submissions.map(({ model, heldOut, gap, board }, i) => (
              <tr key={model} className="line-in border-b border-line" style={{ transitionDelay: `${i * 110}ms` }}>
                <th scope="row" className="py-2.5 font-normal">{model}</th>
                <td className="py-2.5 pl-3 text-right">{heldOut}</td>
                <td className={`py-2.5 pl-3 text-right ${gap === "0.015" ? "font-medium text-accent" : ""}`}>
                  {gap}
                </td>
                <td className={`py-2.5 pl-3 text-right ${board === "0.71" ? "font-medium text-accent" : ""}`}>
                  {board}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </InView>
      <figcaption className="text-note text-fg-secondary">
        C-index on registry patients over 6 rounds of 5-fold validation. The gap is the
        training score minus the held-out score.
      </figcaption>
    </figure>
  );
}
