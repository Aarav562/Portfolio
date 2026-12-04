import { Container } from "@/components/layout/Container";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { DotGrid } from "./DotGrid";
import { SocialLinks } from "./SocialLinks";
import { TerminalReadout } from "./TerminalReadout";

/**
 * Hero section (Figma 2:21 desktop, 2:28 mobile).
 * Top padding is 56px on mobile and 100px on desktop, measured below the 64px fixed navbar.
 * The dot grid shows on desktop only and the terminal readout on mobile only, as in the two frames.
 */
export function Hero() {
  return (
    <section className="pt-14 md:pt-[100px]">
      <Container className="relative">
        {/* In the 1440 frame the grid starts at x=764 and y=64, i.e. 604px into the content and 36px above it. */}
        <DotGrid className="absolute -top-9 left-[604px] hidden xl:block" />

        <div className="relative flex flex-col gap-8 md:gap-9">
          <div className="flex flex-col gap-8">
            <div className="flex max-w-[640px] flex-col items-start gap-6">
              <AvailabilityBadge>Open to AI/ML internships &amp; roles</AvailabilityBadge>

              <div className="flex flex-col gap-3 text-fg">
                <h1 className="text-headline leading-[1.1] font-semibold md:text-display">
                  Aarav D.C
                </h1>
                <p className="text-subtitle-sm font-medium md:text-subtitle">
                  AI Engineer — LLM apps, agentic RAG &amp; retrieval evaluation
                </p>
              </div>

              <p className="text-body text-fg-secondary">
                I build retrieval-augmented systems with LangGraph and benchmark
                them like experiments: ablations, gold evidence, significance
                tests.
              </p>

              <div className="flex gap-3">
                <Button href="#projects">View projects</Button>
                <Button
                  href="https://github.com/Aarav562"
                  variant="ghost"
                  external
                >
                  GitHub ↗
                </Button>
              </div>
            </div>

            <TerminalReadout className="md:hidden" />
          </div>

          <SocialLinks />
        </div>
      </Container>
    </section>
  );
}
