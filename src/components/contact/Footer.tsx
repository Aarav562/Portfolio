import { TextLink } from "@/components/ui/TextLink";

const footerLinks = [
  { label: "GitHub", href: "https://github.com/Aarav562" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aarav-dc" },
];

/**
 * Figma "Footer" (2:1631 desktop, 2:1755 mobile): a top rule with 40px above the content.
 * Desktop: copyright on the left, links on the right. Mobile: stacked 20px apart, plus a credit line
 * that only the mobile frame has.
 */
export function Footer() {
  return (
    <footer className="flex flex-col items-start gap-5 border-t border-line pt-10 font-mono text-caption text-fg-muted md:flex-row md:gap-6">
      <p className="md:flex-1">© 2026 Aarav D.C</p>
      <ul className="flex gap-6">
        {footerLinks.map(({ label, href }) => (
          <li key={href}>
            <TextLink href={href} external>
              {label}
            </TextLink>
          </li>
        ))}
      </ul>
      <p className="md:hidden">Designed in Figma, built by me</p>
    </footer>
  );
}
