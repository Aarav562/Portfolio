import { Container } from "@/components/layout/Container";
import { profile } from "@/content/profile";
import { SectionLinks } from "./SectionLinks";

/**
 * Fixed 64px top bar. Phones get the links alone, spread across the row, because the name is right below in the hero.
 * The hairline appears once a section below the hero is being read.
 */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-transparent bg-bg transition-colors duration-300 has-[[aria-current]]:border-line">
      <Container className="flex h-full items-center justify-between">
        <a
          href="#top"
          className="hidden py-3 font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:block"
        >
          {profile.name}
        </a>

        <nav aria-label="Primary" className="w-full sm:w-auto">
          <SectionLinks />
        </nav>
      </Container>
    </header>
  );
}
