import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/ui/TextLink";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="pt-24 pb-10 text-note text-fg-secondary md:pt-32">
      <Container className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
        <p>© 2026 {profile.name}</p>
        <ul className="flex gap-7">
          <li>
            <TextLink href={profile.github}>GitHub</TextLink>
          </li>
          <li>
            <TextLink href={profile.linkedin}>LinkedIn</TextLink>
          </li>
          <li>
            <TextLink href="https://github.com/Aarav562/Portfolio">Source of this site</TextLink>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
