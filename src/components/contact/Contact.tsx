import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Footer } from "./Footer";

const email = "dcaarav6@gmail.com";

/**
 * Contact section (Figma 2:25 desktop, 2:32 mobile): the contact invitation, then the page footer, 32px apart.
 * The invitation sits under a top rule with 40px above it. Its headline is 32px on mobile and 44px
 * (850px wide) on desktop, both tracked at -2%.
 */
export function Contact() {
  return (
    <Section id="contact" className="pb-8" containerClassName="flex flex-col gap-8">
      <div className="flex flex-col items-start gap-6 border-t border-line pt-10">
        <SectionLabel>04 — Contact</SectionLabel>
        <h2 className="max-w-[850px] text-title font-semibold tracking-[-0.02em] text-fg md:text-headline">
          Let&apos;s build something that retrieves the right answer.
        </h2>
        <Button href={`mailto:${email}`} variant="ghost">
          {email} ↗
        </Button>
      </div>

      <Footer />
    </Section>
  );
}
