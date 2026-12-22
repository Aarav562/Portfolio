"use client";

import { useState } from "react";
import { InView } from "@/components/ui/InView";
import { skills } from "@/content/profile";
import { ara, earlier, novartis, ragApi } from "@/content/projects";

const total = skills.reduce((sum, { items }) => sum + items.length, 0);

const filters = [
  { label: "All skills", used: null },
  { label: "ARA", used: new Set<string>(ara.skills) },
  { label: "RAG API", used: new Set<string>(ragApi.skills) },
  { label: "Novartis", used: new Set<string>(novartis.skills) },
  { label: "Earlier work", used: new Set<string>(earlier.flatMap((project) => project.skills)) },
];

/** One box per area, each skill with its icon. Choosing a project lights the skills it uses and dims the rest. */
export function SkillBoxes() {
  const [selected, setSelected] = useState(0);
  const { label: project, used } = filters[selected];

  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
        <h2 id="skills-heading" className="text-heading font-medium">
          Skills
        </h2>
        <div role="group" aria-label="Show the skills a project uses" className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
          {filters.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={`cursor-pointer rounded-md border px-3 py-2 text-note transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                i === selected
                  ? "border-fg-muted bg-surface text-fg"
                  : "border-line text-fg-secondary hover:border-fg-muted hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="text-note text-fg-secondary">
          {used ? `${project} uses ${used.size} of these ${total}.` : "Pick a project to see what it uses."}
        </p>
      </div>

      <InView className="grid gap-4 md:grid-cols-2">
        {skills.map(({ id, label, items }, box) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-label`}
            style={{ transitionDelay: `${box * 90}ms` }}
            className={`line-in passage-box rounded-xl border border-line bg-surface p-5 md:p-6 ${box === 0 ? "md:col-span-2" : ""}`}
          >
            <h3 id={`${id}-label`} className="text-copy font-medium">
              {label}
            </h3>
            <ul
              className={`mt-5 grid grid-cols-3 gap-x-2 gap-y-6 ${
                box === 0 ? "sm:grid-cols-4 xl:grid-cols-8" : items.length > 6 ? "sm:grid-cols-4 md:grid-cols-3 xl:grid-cols-4" : ""
              }`}
            >
              {items.map(({ name, icon }, i) => (
                <li
                  key={name}
                  style={{ transitionDelay: `${(box * 3 + i) * 18}ms` }}
                  className={`group flex flex-col items-center gap-2.5 text-center transition-opacity duration-300 ${
                    used && !used.has(name) ? "opacity-35" : ""
                  }`}
                >
                  <svg
                    aria-hidden
                    className={`size-7 transition duration-200 group-hover:-translate-y-1 group-hover:text-accent motion-reduce:group-hover:translate-y-0 ${
                      used?.has(name) ? "text-accent" : "text-fg-soft"
                    }`}
                  >
                    <use href={`/icons/skills.svg#${icon}`} />
                  </svg>
                  <span className="text-sm leading-tight text-fg-soft">{name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </InView>
    </div>
  );
}
