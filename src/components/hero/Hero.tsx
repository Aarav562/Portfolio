import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { DotGrid } from "./DotGrid";
import { SocialLinks } from "./SocialLinks";

/**
 * Hero section (Figma 2:21 desktop, 2:28 mobile).
 * Top padding is 56px on mobile and 100px on desktop, measured below the 64px fixed navbar.
 * Mobile shows the same content as desktop, minus the decorative dot field, which only fits from lg up.
 */
export function Hero() {
  return (
    <section className="pt-14 md:pt-[100px]">
      <Container className="relative">
        {/* Sits behind the text on the right, level with the name; the text block is relative so it stays on top. */}
        <DotGrid className="absolute -top-10 right-0 hidden lg:block" />

        <div className="relative flex flex-col gap-8 md:gap-9">
          <div className="flex max-w-[640px] flex-col items-start gap-6">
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

          <SocialLinks />
        </div>
      </Container>
    </section>
  );
}
