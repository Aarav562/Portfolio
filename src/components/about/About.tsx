import { Section } from "@/components/layout/Section";
import { InView } from "@/components/ui/InView";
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

      <InView className="mt-12">
        <dl className="grid gap-x-12 gap-y-9 md:grid-cols-2">
          {facts.map(({ id, label, title, date, detail }, i) => (
            <div key={id} style={{ transitionDelay: `${i * 90}ms` }} className="line-in flex flex-col gap-1.5">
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
      </InView>
    </Section>
  );
}
