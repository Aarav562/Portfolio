import { Container } from "@/components/layout/Container";
import { novartis, ragApi } from "@/content/projects";
import { ChatExchange } from "./ChatExchange";
import { EarlierWork } from "./EarlierWork";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectRow } from "./ProjectRow";
import { SubmissionTable } from "./SubmissionTable";

/** ARA at full width, two projects with their own evidence, then earlier work as a short list. */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="pt-24 md:pt-32">
      {/* Read by screen readers; on screen the first project speaks for itself. */}
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      <Container className="flex flex-col gap-20 md:gap-24">
        <FeaturedProject />
        <ProjectRow project={ragApi}>
          <ChatExchange />
        </ProjectRow>
        <ProjectRow project={novartis}>
          <SubmissionTable />
        </ProjectRow>
        <EarlierWork />
      </Container>
    </section>
  );
}
