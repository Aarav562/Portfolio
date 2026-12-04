type DotGridProps = {
  className?: string;
};

/**
 * Decorative "Fading grid dot" field from the desktop hero.
 * In Figma it is 22 x 10 dots, each 1.5px and #5A5A63, spaced 24px across and 28px down.
 * Their opacity is about 0.22 in the center and fades to about 0.01 at the corners.
 * This draws the same pattern with a repeating CSS gradient and a radial mask instead of 220 images.
 */
export function DotGrid({ className = "" }: DotGridProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none h-[253.5px] w-[505.5px] ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle, rgb(90 90 99 / 0.22) 0.75px, transparent 0.8px)",
        backgroundSize: "24px 28px",
        // Center the first dot at (0.75, 0.75) so dots line up with the Figma coordinates.
        backgroundPosition: "-11.25px -13.25px",
        maskImage:
          "radial-gradient(ellipse 50% 50% at center, #000 0%, rgb(0 0 0 / 0.12) 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 50% 50% at center, #000 0%, rgb(0 0 0 / 0.12) 100%)",
      }}
    />
  );
}
