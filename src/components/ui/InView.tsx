"use client";

import { useEffect, useRef, type ReactNode } from "react";

type InViewProps = { children: ReactNode; className?: string };

/**
 * Plays the .bar-in and .line-in animations inside it (globals.css) once, when it scrolls into view.
 * Content is complete by default: without JavaScript, with reduced motion, or when it is already on screen, nothing is hidden.
 */
export function InView({ children, className }: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.inview = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.inview = "seen";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.inview;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
