"use client";

import { useEffect, useState } from "react";
import { navLinks } from "./navLinks";

/** The nav links, with the section being read underlined. */
export function SectionLinks() {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    // A thin band across the middle of the screen decides which section is being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const href = `#${target.id}`;
          if (isIntersecting) setCurrent(href);
          else setCurrent((now) => (now === href ? null : now));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { href } of navLinks) {
      const section = href.startsWith("#") && document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <ul className="flex justify-between sm:gap-8">
      {navLinks.map(({ label, href, wide }) => (
        <li key={href} className={wide ? "hidden sm:block" : ""}>
          <a
            href={href}
            aria-current={href === current ? "location" : undefined}
            {...(href.endsWith(".pdf") && { target: "_blank" })}
            className="relative block py-3 text-note text-fg-soft transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-[current]:text-fg aria-[current]:after:scale-x-100"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
