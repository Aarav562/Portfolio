import { Section } from "@/components/layout/Section";
import { PassageText } from "@/components/ui/PassageText";
import { skills } from "@/content/profile";

/** Skills as plain text, one line per area. */
export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="flex flex-col gap-5">
        {skills.map(({ id, label, items }) => (
          <div key={id} className="grid gap-x-8 gap-y-0.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <dt className="text-copy text-fg-secondary">{label}</dt>
            <dd className="text-copy text-fg">
              <PassageText id={id}>{items.join(", ")}</PassageText>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
