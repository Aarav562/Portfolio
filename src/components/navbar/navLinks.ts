import { profile } from "@/content/profile";

/** In page order. `wide` links are left out on phones, where the row has space for four. */
export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills", wide: true },
  { label: "Contact", href: "#contact" },
  { label: "Résumé", href: profile.resume },
];
