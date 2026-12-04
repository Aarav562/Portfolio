import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { navLinks, resumeHref } from "./navLinks";

/**
 * Fixed 64px top bar (Figma 2:98 desktop, 2:370 mobile).
 * Logo on the left, then either nav links plus the Resume button (md and up) or the hamburger menu.
 */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 bg-bg">
      <Container className="flex h-full items-center justify-between">
        <a href="#" className="font-mono text-logo text-fg">
          aarav.dc
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="font-mono text-label text-fg-secondary transition-colors hover:text-fg"
            >
              {label}
            </a>
          ))}
          <Button href={resumeHref} variant="ghost" external>
            Resume ↗
          </Button>
        </nav>

        <MobileMenu />
      </Container>
    </header>
  );
}
