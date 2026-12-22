import { Section } from "@/components/layout/Section";
import { PassageText } from "@/components/ui/PassageText";
import { TextLink } from "@/components/ui/TextLink";
import { contactLine, profile } from "@/content/profile";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="flex flex-col items-start gap-8">
        <p className="max-w-[40rem] text-statement text-fg-soft">
          <PassageText id="contact-line">{contactLine}</PassageText>
        </p>
        <p className="text-feature font-medium">
          <TextLink href={`mailto:${profile.email}`} className="underline-offset-8">
            {profile.email}
          </TextLink>
        </p>
      </div>
    </Section>
  );
}
