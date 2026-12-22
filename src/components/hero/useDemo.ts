import { useEffect, useRef, useState, type RefObject } from "react";

const HOLD_MS = 3200;
const TYPE_MS = 55;

/**
 * Plays the search once by typing each query, then stops on the last one.
 * It only runs while the area is on screen, never with reduced motion, and `stop` ends it for good.
 */
export function useDemo(area: RefObject<HTMLElement | null>, queries: readonly string[], show: (typed: string, done: boolean) => void) {
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);
  const latestShow = useRef(show);
  useEffect(() => {
    latestShow.current = show;
  });

  useEffect(() => {
    const element = area.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let query = 0;
    let typed = 0;

    const step = () => {
      if (stopped.current || !visible) return;
      if (query === queries.length) {
        stopped.current = true;
        setPlaying(false);
        return;
      }
      setPlaying(true);
      typed += 1;
      const text = queries[query];
      const done = typed === text.length;
      latestShow.current(text.slice(0, typed), done);
      if (done) {
        query += 1;
        typed = 0;
      }
      timer = setTimeout(step, done ? HOLD_MS : TYPE_MS);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        clearTimeout(timer);
        if (visible) timer = setTimeout(step, HOLD_MS);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [area, queries]);

  const stop = () => {
    stopped.current = true;
    setPlaying(false);
  };

  return { playing, stop };
}
