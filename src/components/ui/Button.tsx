import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** primary: light fill, dark text. ghost: page background with a 1px border. */
  variant?: "primary" | "ghost";
  /** Opens in a new tab (GitHub, résumé, etc.). */
  external?: boolean;
  className?: string;
};

const variants = {
  primary: "bg-fg text-bg hover:bg-fg/90",
  ghost: "border border-line bg-bg text-fg hover:border-fg-muted",
} as const;

/** Link styled as a Figma "Button": Inter Medium 14px, 12/20 padding, 8px radius. */
export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-button px-5 py-3 font-sans text-ui font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
