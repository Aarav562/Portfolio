import { bio, contactLine, facts, skills } from "./profile";
import { ara, earlier, novartis, ragApi, type Project } from "./projects";

/** Where a passage sits on the page. The hero map draws one cluster of dots per group. */
export const groups = ["ARA", "RAG API", "Novartis", "Earlier work", "About"] as const;
export type Group = (typeof groups)[number];

export type Passage = {
  /** Element id on the page, so a search result can link to the exact sentence. */
  id: string;
  group: Group;
  /** Shown above a search result and indexed with the text, the way ARA puts a paper and section title on each chunk. */
  label: string;
  /** Extra words to index that a visitor might type but the page doesn't use. */
  keywords?: string;
  text: string;
};

const fromProject = (project: Project, group: Group): Passage[] => {
  const { slug, title, summary, points, stack } = project;
  return [
    { id: `${slug}-summary`, group, label: title, text: summary },
    ...points.map((text, i) => ({ id: `${slug}-${i + 1}`, group, label: title, text })),
    { id: `${slug}-stack`, group, label: title, keywords: "stack tech built with", text: stack.join(", ") },
  ];
};

export const passages: Passage[] = [
  ...fromProject(ara, "ARA"),
  ...fromProject(ragApi, "RAG API"),
  ...fromProject(novartis, "Novartis"),
  ...earlier.map(
    ({ slug, title, summary, stack }): Passage => ({
      id: `${slug}-summary`,
      group: "Earlier work",
      label: title,
      keywords: stack.join(" "),
      text: summary,
    }),
  ),
  ...bio.map((text, i): Passage => ({ id: `bio-${i + 1}`, group: "About", label: "About", text })),
  ...facts.map(({ id, label, title, date, detail }): Passage => ({
    id,
    group: "About",
    label,
    keywords: date,
    text: detail ? `${title}. ${detail}` : title,
  })),
  ...skills.map(({ id, label, items }): Passage => ({
    id,
    group: "About",
    label: `Skills: ${label}`,
    text: items.map((item) => item.name).join(", "),
  })),
  {
    id: "contact-line",
    group: "About",
    label: "Contact",
    keywords: "hire hiring job email",
    text: contactLine,
  },
];
