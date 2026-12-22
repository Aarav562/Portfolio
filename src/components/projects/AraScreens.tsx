"use client";

import { useRef, useState, type KeyboardEvent } from "react";

/** Prebuilt sizes in public/projects. `phone` is a closer crop, since the full window is unreadable at that width. */
const screens = [
  {
    id: "ask",
    tab: "Ask",
    file: "ara-chat",
    widths: [1120, 1916],
    phone: "ara-answer-812",
    caption: "A question about the ColBERT paper, answered with a citation to page 5.",
    alt: "ARA answering how ColBERT makes ranking with BERT cheaper. The answer has numbered citations, and the paper is open beside it at page 5 with the cited lines highlighted in yellow.",
  },
  {
    id: "notes",
    tab: "Write notes",
    file: "ara-notes",
    widths: [1086],
    phone: "ara-notes-detail-718",
    caption: "An answer or a passage can be saved to a note, together with its sources.",
    alt: "ARA's Notes page: a searchable list of notes on the left, and an open note about diagnosing retrieval failures on the right.",
  },
  {
    id: "graph",
    tab: "Connect notes",
    file: "ara-graph",
    widths: [1120, 1916],
    phone: "ara-graph-detail-650",
    caption: "ARA suggests how two notes relate, with the passages behind it. You accept, edit or dismiss each link.",
    alt: "ARA's note graph. A suggested link says one note addresses a limitation in another, and a panel shows the reason, the evidence, and buttons to accept, edit or dismiss it.",
  },
];

const srcSet = (file: string, widths: number[], type: string) =>
  widths.map((w) => `/projects/${file}-${w}.${type} ${w}w`).join(", ");

/** ARA's main screens as tabs. A screen is loaded when its tab is first opened. */
export function AraScreens() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { id, file, widths, phone, caption, alt } = screens[current];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (current + step + screens.length) % screens.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="ARA screens" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {screens.map((screen, i) => (
          <button
            key={screen.id}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`ara-tab-${screen.id}`}
            aria-selected={i === current}
            aria-controls="ara-screen"
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            className={`cursor-pointer rounded-md border px-3 py-2 text-note transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              i === current
                ? "border-fg-muted bg-surface text-fg"
                : "border-line text-fg-secondary hover:border-fg-muted hover:text-fg"
            }`}
          >
            {screen.tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="ara-screen" aria-labelledby={`ara-tab-${id}`} className="flex flex-col gap-3">
        <div className="aspect-[812/436] overflow-hidden rounded-lg bg-surface md:aspect-[1916/800]">
          <picture key={id} className="screen-in block">
            <source media="(max-width: 767px)" type="image/avif" srcSet={`/projects/${phone}.avif`} />
            <source media="(max-width: 767px)" type="image/webp" srcSet={`/projects/${phone}.webp`} />
            <source type="image/avif" srcSet={srcSet(file, widths, "avif")} sizes="(max-width: 1184px) 100vw, 1120px" />
            <img
              src={`/projects/${file}-${widths[0]}.webp`}
              srcSet={srcSet(file, widths, "webp")}
              sizes="(max-width: 1184px) 100vw, 1120px"
              width={1916}
              height={800}
              loading="lazy"
              decoding="async"
              alt={alt}
              className="h-auto w-full brightness-90"
            />
          </picture>
        </div>
        <p className="min-h-[4.4rem] text-note text-fg-secondary md:min-h-0">{caption}</p>
      </div>
    </div>
  );
}
