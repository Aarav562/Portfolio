type FactItemProps = {
  label: string;
  fact: string;
  detail?: string;
};

/**
 * One entry in the About facts column (Experience / Education / Achievements):
 * top border, then a mono 12px label, a 14px primary fact and an optional 14px secondary detail.
 */
export function FactItem({ label, fact, detail }: FactItemProps) {
  return (
    <div className="flex flex-col gap-2 border-t border-line pt-5">
      <dt className="font-mono text-caption text-fg-muted">{label}</dt>
      <dd className="text-ui text-fg">{fact}</dd>
      {detail && <dd className="text-ui text-fg-secondary">{detail}</dd>}
    </div>
  );
}
