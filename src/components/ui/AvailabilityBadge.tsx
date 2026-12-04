import Image from "next/image";

type AvailabilityBadgeProps = {
  children: string;
};

/** Surface pill with the green "available" dot. Text is 11px on mobile, 13px from md up. */
export function AvailabilityBadge({ children }: AvailabilityBadgeProps) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-2.5 py-[5px] font-mono text-micro whitespace-nowrap text-fg-secondary md:text-label">
      <Image src="/icons/status-dot.svg" alt="" width={6} height={6} />
      {children}
    </p>
  );
}
