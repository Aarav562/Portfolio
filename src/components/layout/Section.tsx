import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  /** Anchor id that the navbar links to, e.g. "about". */
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
};

/** Page section: 96px top padding on mobile and 160px on desktop, content inside a Container. */
export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
}: SectionProps) {
  return (
    <section id={id} className={`pt-24 md:pt-40 ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
