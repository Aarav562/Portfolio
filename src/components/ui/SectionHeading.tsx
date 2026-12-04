import { SectionLabel } from "./SectionLabel";

type SectionHeadingProps = {
  /** Numbered label above the title, e.g. "01 — About". */
  label: string;
  title: string;
  className?: string;
};

/** Section label stacked 12px above an Inter Semibold 32px title (Figma "About heading" and the others). */
export function SectionHeading({ label, title, className = "" }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="text-title font-semibold text-fg">{title}</h2>
    </div>
  );
}
