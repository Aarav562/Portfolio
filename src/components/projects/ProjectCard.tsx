import Image from "next/image";
import type { ReactNode } from "react";
import { TextLink } from "@/components/ui/TextLink";

export type ProjectCardProps = {
  /** Top-left mono label, e.g. "FEATURED / 01" or "PROJECT / 02". */
  index: string;
  title: string;
  description: string;
  highlights: string[];
  /** Tech stack, shown as one mono line joined with " · ". */
  tech: string[];
  teamProject?: boolean;
  /** Featured card: 28px title on desktop instead of 24px. */
  featured?: boolean;
  repo?: { url: string; path: string };
  detailsHref: string;
  /**
   * Optional block beside the technical detail from lg up, stacked on smaller screens.
   * "after": evidence panel to the right of a 580px detail column (ARA).
   * "before": image to the left of a 330px detail column, vertically centered (Employee Attrition).
   */
  media?: { content: ReactNode; position: "before" | "after" };
};

/**
 * Figma project card: a surface card with 28px padding (20px on mobile) and 24px gaps.
 * Inside: heading, body, and an action row with the repo link and "Details →".
 * The card fills its grid cell and pins the action row to the bottom, so cards in the same row match heights.
 */
export function ProjectCard({
  index,
  title,
  description,
  highlights,
  tech,
  teamProject = false,
  featured = false,
  repo,
  detailsHref,
  media,
}: ProjectCardProps) {
  const detail = (
    <div
      className={`flex flex-col gap-5 text-fg-secondary ${
        media?.position === "after" ? "lg:w-[580px] lg:shrink-0" : ""
      } ${media?.position === "before" ? "lg:w-[330px] lg:shrink-0" : ""}`}
    >
      <ul className="flex flex-col gap-3 text-body-sm">
        {highlights.map((h) => (
          <li key={h} className="flex gap-2.5">
            <span aria-hidden>•</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <p className="font-mono text-caption">{tech.join(" · ")}</p>
    </div>
  );

  return (
    <article className="flex h-full flex-col gap-6 rounded-card border border-line bg-surface p-5 md:p-7">
      <header className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <p className="flex-1 font-mono text-micro text-fg-muted">{index}</p>
          {teamProject && (
            <p className="shrink-0 rounded-full border border-line-strong px-2 py-0.5 font-mono text-nano text-fg-secondary">
              Team project
            </p>
          )}
        </div>
        <h3
          className={`text-card-title-sm font-semibold text-fg ${
            featured ? "md:text-card-title" : ""
          }`}
        >
          {title}
        </h3>
        <p className="text-body text-fg-secondary">{description}</p>
      </header>

      <div
        className={`flex flex-1 flex-col gap-5 lg:flex-row lg:gap-6 ${
          media?.position === "before" ? "lg:items-center" : "lg:items-start"
        } ${media?.position === "after" ? "gap-6" : ""}`}
      >
        {media?.position === "before" && (
          <div className="min-w-0 flex-1">{media.content}</div>
        )}
        {detail}
        {media?.position === "after" && (
          <div className="min-w-0 flex-1">{media.content}</div>
        )}
      </div>

      <footer className="flex items-center gap-3 border-t border-line pt-5">
        {repo && (
          <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-fit items-center gap-2"
            >
              <Image src="/icons/github-card.svg" alt="" width={16} height={16} />
              <span className="font-mono text-label text-fg-secondary transition-colors group-hover:text-fg">
                Code ↗
              </span>
            </a>
            <p className="break-words font-mono text-pico text-fg-muted md:text-micro">
              {repo.path}
            </p>
          </div>
        )}
        <TextLink
          href={detailsHref}
          external
          className={repo ? "shrink-0" : "ml-auto"}
        >
          Details →
        </TextLink>
      </footer>
    </article>
  );
}
