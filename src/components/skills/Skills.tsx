import { Container } from "@/components/layout/Container";
import { SkillBoxes } from "./SkillBoxes";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="pt-20 md:pt-24">
      <Container>
        <div className="border-t border-line pt-8">
          <SkillBoxes />
        </div>
      </Container>
    </section>
  );
}
