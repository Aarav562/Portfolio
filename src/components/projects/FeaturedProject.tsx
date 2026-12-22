import { PassageText } from "@/components/ui/PassageText";
import { TextLink } from "@/components/ui/TextLink";
import { ara } from "@/content/projects";
import { RecallSteps } from "./RecallSteps";

/** ARA: the statement, a full-width screenshot, then how it works beside the evaluation. */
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

      <figure className="flex flex-col gap-3">
        {/* Phones get a crop of the answer and its citation, which would be unreadable in the full window. */}
        <picture>
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet="/projects/ara-answer-812.avif"
            width={812}
            height={436}
          />
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet="/projects/ara-answer-812.webp"
            width={812}
            height={436}
          />
          <source
            type="image/avif"
            srcSet="/projects/ara-chat-1120.avif 1120w, /projects/ara-chat-1916.avif 1916w"
            sizes="(max-width: 1184px) 100vw, 1120px"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer; the sizes are prebuilt */}
          <img
            src="/projects/ara-chat-1120.webp"
            srcSet="/projects/ara-chat-1120.webp 1120w, /projects/ara-chat-1916.webp 1916w"
            sizes="(max-width: 1184px) 100vw, 1120px"
            width={1916}
            height={800}
            loading="lazy"
            decoding="async"
            alt="ARA answering how ColBERT makes ranking with BERT cheaper. The answer has numbered citations, and the paper is open beside it at page 5 with the cited lines highlighted in yellow."
            className="h-auto w-full rounded-lg brightness-90"
          />
        </picture>
        <figcaption className="text-note text-fg-secondary">
          A question about the ColBERT paper. The cited lines are marked on page 5.
        </figcaption>
      </figure>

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
        <RecallSteps />
      </div>
    </article>
  );
}
