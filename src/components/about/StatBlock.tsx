type StatBlockProps = {
  value: string;
  label: string;
};

/** Figma "Stat block": 26px accent value above a 10px secondary label, both mono. */
export function StatBlock({ value, label }: StatBlockProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1 font-mono">
      {/* <dt> comes first for valid <dl> markup; order-* puts the value on top visually. */}
      <dt className="order-2 text-nano text-fg-secondary">{label}</dt>
      <dd className="order-1 whitespace-nowrap text-stat text-accent">{value}</dd>
    </div>
  );
}
