import type { ReactNode } from "react";
import { PassageText } from "@/components/ui/PassageText";
import { TextLink } from "@/components/ui/TextLink";
import type { Project } from "@/content/projects";

type ProjectRowProps = {
  project: Project;
  /** The project's own evidence: a response, a results table. */
  children: ReactNode;
};

/** A project below the featured one: name and link in the margin, then the text and its evidence. */
export function ProjectRow({ project, children }: ProjectRowProps) {
  const { slug, title, date, summary, points, stack, repo } = project;

  return (
    <article
      aria-labelledby={`${slug}-title`}
      className="grid gap-x-12 gap-y-6 border-t border-line pt-8 lg:grid-cols-[17rem_minmax(0,1fr)]"
    >
      <header className="flex flex-col gap-2">
        <h3 id={`${slug}-title`} className="text-heading font-medium text-balance">
          {title}
        </h3>
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-note text-fg-secondary">
          <span>{date}</span>
          <TextLink href={repo}>Code on GitHub</TextLink>
        </p>
      </header>

      <div className="flex min-w-0 flex-col gap-7">
        <p className="max-w-[40rem] text-statement text-fg">
          <PassageText id={`${slug}-summary`}>{summary}</PassageText>
        </p>
        <div className="grid gap-x-12 gap-y-7 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="flex flex-col gap-4">
            {points.map((point, i) => (
              <p key={point} className="text-copy text-fg-soft">
                <PassageText id={`${slug}-${i + 1}`}>{point}</PassageText>
              </p>
            ))}
            <p className="text-note text-fg-secondary">
              <PassageText id={`${slug}-stack`}>{stack.join(", ")}</PassageText>
            </p>
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </article>
  );
}
