type PassageTextProps = {
  /** Must match the passage's id in src/content/passages.ts. */
  id: string;
  children: string;
};

/** One searchable sentence. A link to its id scrolls here and marks the text (see .passage in globals.css). */
export function PassageText({ id, children }: PassageTextProps) {
  return (
    <span id={id} className="passage">
      {children}
    </span>
  );
}
