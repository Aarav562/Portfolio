import { PassageText } from "@/components/ui/PassageText";
import { TextLink } from "@/components/ui/TextLink";
import { earlier } from "@/content/projects";
import { profile } from "@/content/profile";

/** Older projects, one line each. */
export function EarlierWork() {
  return (
    <div className="grid gap-x-12 gap-y-6 border-t border-line pt-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <h3 className="text-heading font-medium">Earlier work</h3>
      <div className="flex flex-col gap-6">
        <ul className="flex flex-col gap-6">
          {earlier.map(({ slug, title, date, summary, repo }) => (
            <li key={slug} className="flex flex-col gap-1">
              <p className="flex flex-wrap gap-x-5 text-copy">
                <TextLink href={repo}>{title}</TextLink>
                <span className="text-fg-secondary">{date}</span>
              </p>
              <p className="max-w-[40rem] text-copy text-fg-secondary">
                <PassageText id={`${slug}-summary`}>{summary}</PassageText>
              </p>
            </li>
          ))}
        </ul>
        <p className="text-note text-fg-secondary">
          The rest is on <TextLink href={`${profile.github}?tab=repositories`}>GitHub</TextLink>.
        </p>
      </div>
    </div>
  );
}
