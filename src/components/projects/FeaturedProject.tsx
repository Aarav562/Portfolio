import { InView } from "@/components/ui/InView";
import { PassageText } from "@/components/ui/PassageText";
import { TextLink } from "@/components/ui/TextLink";
import { ara } from "@/content/projects";
import { AraScreens } from "./AraScreens";
import { RecallSteps } from "./RecallSteps";

/** ARA: the statement, its screens at full width, then how it works beside the evaluation. */
export function FeaturedProject() {
  const { slug, title, date, summary, points, stack, repo } = ara;

  return (
    <article aria-labelledby={`${slug}-title`} className="flex flex-col gap-10 md:gap-12">
      <header className="grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
        <h3 id={`${slug}-title`} className="text-feature font-medium text-balance">
          {title}
        </h3>
        <div className="flex flex-col gap-3">
          <p className="text-statement text-fg-soft">
            <PassageText id={`${slug}-summary`}>{summary}</PassageText>
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-1 text-note text-fg-secondary">
            <span>{date}</span>
            <TextLink href={repo}>Code on GitHub</TextLink>
          </p>
        </div>
      </header>

      <AraScreens />

      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          {points.map((point, i) => (
            <p key={point} className="text-copy text-fg-soft">
              <PassageText id={`${slug}-${i + 1}`}>{point}</PassageText>
            </p>
          ))}
          <p className="text-note text-fg-secondary">
            <PassageText id={`${slug}-stack`}>{stack.join(", ")}</PassageText>
          </p>
        </div>
        <InView>
          <RecallSteps />
        </InView>
      </div>
    </article>
  );
}
