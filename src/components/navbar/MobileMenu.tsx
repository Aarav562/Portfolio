"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { navLinks, resumeHref } from "./navLinks";

/**
 * Hamburger button and drop-down panel for viewports below md.
 * Figma only shows the closed state (2:370), so the open panel uses the same tokens as the desktop nav.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="-mr-2 flex px-2 py-1 focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Image src="/icons/menu.svg" alt="" width={24} height={30} />
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="absolute inset-x-0 top-16 border-b border-line bg-bg px-5 pt-2 pb-6"
        >
          <ul className="flex flex-col">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-label text-fg-secondary transition-colors hover:text-fg"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={resumeHref} variant="ghost" external className="mt-3">
            Resume ↗
          </Button>
        </nav>
      )}
    </div>
  );
}
