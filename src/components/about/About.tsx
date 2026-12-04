import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FactItem } from "./FactItem";
import { StatBlock } from "./StatBlock";

const facts = [
  {
    label: "Experience",
    fact: "ML Data Annotator, STREET · Jan 2026 – Apr 2026",
    detail:
      "Annotated 50+ hours of football match footage to train computer vision models; refined labeling specs to reduce inter-annotator disagreement.",
  },
  {
    label: "Education",
    fact: "B.Tech CSE (AI & ML), Vignan's University · 2023 – Present",
  },
  {
    label: "Achievements",
    fact: "450+ DSA problems solved (LeetCode, GFG)",
    detail:
      "COMPEX Scholarship, fully funded by the Government of India · Agentic AI Club member",
  },
];

const stats = [
  { value: "450+", label: "DSA problems" },
  { value: "5", label: "shipped projects" },
  { value: "76%", label: "Recall@8 achieved" },
];

/**
 * About section (Figma 2:22 desktop, 2:29 mobile).
 * Desktop: the bio (640px) and the facts column (432px) sit side by side with a 48px gap.
 * Mobile: everything stacks, and an "At a glance" stat row appears at the bottom (mobile frame only).
 */
export function About() {
  return (
    <Section id="about" containerClassName="flex flex-col gap-10">
      <SectionHeading label="01 — About" title="A little context." />

      <div className="flex flex-col gap-10 md:grid md:grid-cols-[640fr_432fr] md:items-start md:gap-12">
        <p className="text-body text-fg-secondary md:text-lead">
          I&apos;m a B.Tech CSE (AI &amp; ML) student at Vignan&apos;s Foundation
          for Science, Technology &amp; Research, Guntur (2023 – present). I like
          the unglamorous parts of LLM engineering: chunking, retrieval,
          reranking and evaluation, because that&apos;s where answers get right
          or wrong. I build Python backends in FastAPI, work with vector
          databases, and ship local-first LLM stacks with Ollama.
        </p>

        <dl className="flex flex-col gap-6">
          {facts.map((f) => (
            <FactItem key={f.label} {...f} />
          ))}
        </dl>
      </div>

      <dl
        aria-label="At a glance"
        className="flex gap-3 border-t border-line pt-7 md:hidden"
      >
        {stats.map((s) => (
          <StatBlock key={s.label} {...s} />
        ))}
      </dl>
    </Section>
  );
}
