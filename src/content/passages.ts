import { bio, contactLine, facts, skills } from "./profile";
import { ara, earlier, novartis, ragApi, type Project } from "./projects";

/** Where a passage sits on the page. The hero map draws one cluster of dots per group. */
export const groups = ["ARA", "RAG API", "Novartis", "Earlier work", "About"] as const;
export type Group = (typeof groups)[number];

export type Passage = {
  /** Element id on the page, so a search result can link to the exact sentence. */
  id: string;
  group: Group;
  /** Words added to the index but not shown, e.g. the project title. ARA does the same with its chunk headers. */
  header: string;
  text: string;
};

const fromProject = (project: Project, group: Group): Passage[] => {
  const { slug, title, summary, points, stack } = project;
  return [
    { id: `${slug}-summary`, group, header: title, text: summary },
    ...points.map((text, i) => ({ id: `${slug}-${i + 1}`, group, header: title, text })),
    { id: `${slug}-stack`, group, header: `${title} built with stack`, text: stack.join(", ") },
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
      header: `${title} ${stack.join(" ")}`,
      text: summary,
    }),
  ),
  ...bio.map((text, i): Passage => ({ id: `bio-${i + 1}`, group: "About", header: "About Aarav", text })),
  ...facts.map(({ id, label, title, date, detail }): Passage => ({
    id,
    group: "About",
    header: `${label} ${date ?? ""}`,
    text: detail ? `${title}. ${detail}` : title,
  })),
  ...skills.map(({ id, label, items }): Passage => ({
    id,
    group: "About",
    header: `Skills ${label}`,
    text: items.join(", "),
  })),
  {
    id: "contact-line",
    group: "About",
    header: "Contact hire email internship",
    text: contactLine,
  },
];
