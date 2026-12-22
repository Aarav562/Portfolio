import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  /** Anchor id that the navbar links to, e.g. "about". */
  id: string;
  title: string;
  children: ReactNode;
};

/** Page section on the same grid as the project rows: heading in the margin, content beside it. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="pt-20 md:pt-24">
      <Container>
        <div className="grid gap-x-12 gap-y-6 border-t border-line pt-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <h2 id={`${id}-heading`} className="text-heading font-medium">
            {title}
          </h2>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}
