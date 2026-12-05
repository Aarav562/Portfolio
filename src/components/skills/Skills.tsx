import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "./SkillCard";
import { skillCategories } from "./skillsData";

/**
 * Skills section (heading from Figma 2:24).
 * Three category cards: stacked on mobile, two across from md, three across from lg.
 * The grid stretches each card to its row height.
 */
export function Skills() {
  return (
    <Section id="skills" containerClassName="flex flex-col gap-8">
      <SectionHeading label="03 — Skills" title="A practical toolkit." />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <SkillCard key={category.title} {...category} />
        ))}
      </div>
    </Section>
  );
}
