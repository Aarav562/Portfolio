import { Container } from "@/components/layout/Container";
import { profile } from "@/content/profile";
import { navLinks } from "./navLinks";

/**
 * Fixed 64px top bar. Phones get the links alone, spread across the row, because the name is right below in the hero.
 * No menu button, so no client JavaScript.
 */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 bg-bg">
      <Container className="flex h-full items-center justify-between">
        <a
          href="#top"
          className="hidden py-3 font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:block"
        >
          {profile.name}
        </a>

        <nav aria-label="Primary" className="w-full sm:w-auto">
          <ul className="flex justify-between sm:gap-8">
            {navLinks.map(({ label, href, wide }) => (
              <li key={href} className={wide ? "hidden sm:block" : ""}>
                <a
                  href={href}
                  {...(href.endsWith(".pdf") && { target: "_blank" })}
                  className="block py-3 text-note text-fg-soft transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
