import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { EvidencePanel } from "./EvidencePanel";
import { ProjectCard } from "./ProjectCard";
import {
  earlierProjects,
  featuredProject,
  moreProjectsHref,
  pairedProjects,
} from "./projectData";

/**
 * Projects section (Figma 2:23 desktop, 2:30 mobile).
 * Desktop rows: featured card, two half-width cards (24px gap), then two cards for earlier work.
 * Rows are 32px apart. On mobile every card stacks.
 */
export function Projects() {
  const { evidence, ...featured } = featuredProject;

  return (
    <Section id="projects" containerClassName="flex flex-col gap-8">
      <SectionHeading label="02 — Projects" title="Built, tested, shipped." />

      <ProjectCard
        {...featured}
        media={<EvidencePanel {...evidence} />}
      />

      <div className="grid gap-8 md:grid-cols-2 md:gap-6">
        {pairedProjects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-6">
        {earlierProjects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      <div className="flex justify-center pt-3">
        <TextLink href={moreProjectsHref} external>
          More on GitHub ↗
        </TextLink>
      </div>
    </Section>
  );
}
