import { Section } from "@/components/layout/Section";
import { PassageText } from "@/components/ui/PassageText";
import { bio, facts } from "@/content/profile";

/** Bio, then experience and education as labelled entries. */
export function About() {
  return (
    <Section id="about" title="About">
      <div className="flex max-w-[44rem] flex-col gap-5 text-statement text-fg-soft">
        {bio.map((text, i) => (
          <p key={text}>
            <PassageText id={`bio-${i + 1}`}>{text}</PassageText>
          </p>
        ))}
      </div>

      <dl className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
        {facts.map(({ id, label, title, date, detail }) => (
          <div key={id} className="flex flex-col gap-1.5">
            <dt className="text-note text-fg-secondary">
              {label}
              {date && `, ${date}`}
            </dt>
            <dd className="text-copy text-fg-secondary">
              <PassageText id={id}>
                <span className="text-fg">{title}</span>
                {detail && <>. {detail}</>}
              </PassageText>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
