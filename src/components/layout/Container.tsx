import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Centers content at the Figma width of 1120px.
 * The 20px side padding (mobile frame) sits outside that width because of box-content,
 * so at 1440px the content stays 1120px wide.
 */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto box-content max-w-page px-5 ${className}`}>
      {children}
    </div>
  );
}
