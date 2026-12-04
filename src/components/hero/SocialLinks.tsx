import Image from "next/image";
import { TextLink } from "@/components/ui/TextLink";

const links = [
  {
    icon: "/icons/github.svg",
    label: "github.com/Aarav562",
    href: "https://github.com/Aarav562",
  },
  {
    icon: "/icons/linkedin.svg",
    label: "linkedin.com/in/aarav-dc",
    href: "https://www.linkedin.com/in/aarav-dc",
  },
  {
    icon: "/icons/mail.svg",
    label: "dcaarav6@gmail.com",
    href: "mailto:dcaarav6@gmail.com",
  },
];

/** Icon + text link row. Stacked with a 12px gap on mobile, a row with a 28px gap from md up. */
export function SocialLinks() {
  return (
    <ul className="flex flex-col gap-3 md:flex-row md:gap-7">
      {links.map(({ icon, label, href }) => (
        <li key={href} className="flex items-center gap-2">
          <Image src={icon} alt="" width={16} height={16} />
          <TextLink href={href} external={!href.startsWith("mailto:")}>
            {label} ↗
          </TextLink>
        </li>
      ))}
    </ul>
  );
}
