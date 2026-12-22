import type { ReactNode } from "react";

type PassageTextProps = {
  /** Must match the passage's id in src/content/passages.ts. */
  id: string;
  /** Inline content only, so the highlight can follow the lines of text. */
  children: ReactNode;
};

/** One searchable sentence. A link to its id scrolls here and marks the text (see .passage in globals.css). */
export function PassageText({ id, children }: PassageTextProps) {
  return (
    <span id={id} className="passage">
      {children}
    </span>
  );
}
