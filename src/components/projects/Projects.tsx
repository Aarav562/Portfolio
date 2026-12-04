import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { EvidencePanel } from "./EvidencePanel";
import { ProjectCard } from "./ProjectCard";
import {
  attritionProject,
  fakeNewsProject,
  featuredProject,
  moreProjectsHref,
  pairedProjects,
} from "./projectData";

/**
 * Projects section (Figma 2:23 desktop, 2:30 mobile).
 * Desktop rows: featured card, two half-width cards (24px gap), then two full-width cards.
 * Rows are 32px apart. On mobile every card stacks.
 */
export function Projects() {
  const { evidence, ...featured } = featuredProject;

  return (
    <Section id="projects" containerClassName="flex flex-col gap-8">
      <SectionHeading label="02 — Projects" title="Built, tested, shipped." />

      <ProjectCard
        {...featured}
        media={{ position: "after", content: <EvidencePanel {...evidence} /> }}
      />

      <div className="grid gap-8 md:grid-cols-2 md:gap-6">
        {pairedProjects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      <ProjectCard {...fakeNewsProject} />

      <ProjectCard
        {...attritionProject}
        media={{
          position: "before",
          content: (
            <a
              href={attritionProject.detailsHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the interactive Employee Attrition dashboard on Tableau Public"
              className="block rounded-button transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Image
                src="/projects/attrition-dashboard.png"
                alt="Tableau executive overview: 2,800 employees, 40.71% attrition rate, attrition donut chart, and employee counts by department and role level."
                width={1311}
                height={752}
                sizes="(min-width: 1024px) 708px, 100vw"
                className="h-auto w-full rounded-button"
              />
            </a>
          ),
        }}
      />

      <div className="flex justify-center pt-3">
        <TextLink href={moreProjectsHref} external>
          More on GitHub ↗
        </TextLink>
      </div>
    </Section>
  );
}
