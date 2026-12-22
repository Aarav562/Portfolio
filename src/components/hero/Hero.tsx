import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/ui/TextLink";
import { profile } from "@/content/profile";
import { PageSearch } from "./PageSearch";

/** Name, what I do and where to find me, then a working search over the page. */
export function Hero() {
  return (
    <section aria-label="Introduction" className="pt-10 md:pt-12">
      <Container>
        <PageSearch>
          <div className="mb-8 flex flex-col gap-5 md:mb-10">
            <h1 className="text-name font-medium">{profile.name}</h1>
            <p className="max-w-[36rem] text-statement text-fg-soft">{profile.statement}</p>
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-note">
              <li>
                <TextLink href={profile.github}>GitHub</TextLink>
              </li>
              <li>
                <TextLink href={profile.linkedin}>LinkedIn</TextLink>
              </li>
              <li>
                <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
              </li>
            </ul>
          </div>
        </PageSearch>
      </Container>
    </section>
  );
}
