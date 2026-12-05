import Image from "next/image";
import type { SkillCategory } from "./skillsData";

/**
 * One skill category: an accent icon beside the title, then a two-column grid of technologies.
 * Same surface, border, radius and padding as the project cards. The card fills its grid cell so cards in a row match heights.
 * Hover lifts the border and brightens the technology names.
 */
export function SkillCard({ title, icon, skills }: SkillCategory) {
  return (
    <article className="group flex h-full flex-col gap-6 rounded-card border border-line bg-surface p-5 transition-colors duration-200 hover:border-line-strong md:p-7">
      <header className="flex items-center gap-3">
        <Image src={icon} alt="" width={20} height={20} className="size-5 shrink-0" />
        <h3 className="text-lead font-semibold text-fg">{title}</h3>
      </header>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-5">
        {skills.map((skill) => (
          <li key={skill.name} className="flex min-w-0 items-center gap-3">
            <Image
              src={skill.icon}
              alt=""
              width={20}
              height={20}
              className="size-5 shrink-0"
            />
            <span className="min-w-0 break-words font-mono text-label text-fg-secondary transition-colors duration-200 group-hover:text-fg">
              {skill.name}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
