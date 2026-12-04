type SectionLabelProps = {
  children: string;
  className?: string;
};

/** Figma "Section label": JetBrains Mono 13px muted, e.g. "01 — About". */
export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p className={`font-mono text-label text-fg-muted ${className}`}>
      {children}
    </p>
  );
}
