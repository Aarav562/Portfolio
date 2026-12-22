import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** Underlined text link. Web links open in a new tab; email and page links do not. */
export function TextLink({ href, children, className = "" }: TextLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`text-fg underline decoration-fg-muted decoration-1 underline-offset-[5px] transition-colors hover:decoration-accent focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      {children}
    </a>
  );
}
