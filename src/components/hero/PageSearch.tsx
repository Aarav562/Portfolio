"use client";

import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { passages, type Passage } from "@/content/passages";
import { WORD, createIndex, stem, type Hit } from "@/lib/search";
import { PassageMap } from "./PassageMap";
import { useDemo } from "./useDemo";

const search = createIndex(passages);
const RESULTS = 3;
const FIRST_QUERY = "How do you test retrieval?";
const EXAMPLES = ["overfitting", "FastAPI", "internships"];
const DEMO = ["Can the model invent a reference?", "Did less overfitting help the score?", FIRST_QUERY];

/** Text with its matching words marked. */
function Marked({ text, matched }: { text: string; matched: Hit["matched"] }) {
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(WORD)) {
    if (!matched.has(stem(match[0]))) continue;
    parts.push(text.slice(end, match.index), <mark key={match.index}>{match[0]}</mark>);
    end = match.index + match[0].length;
  }
  parts.push(text.slice(end));
  return <>{parts}</>;
}

/** Follows a result even when its hash is already in the address bar. */
function goTo(id: string) {
  if (window.location.hash === `#${id}`) document.getElementById(id)?.scrollIntoView();
  else window.location.hash = id;
}

/**
 * Search over the sentences of this page, ranked with BM25 in the browser.
 * It opens on a worked example, so the server-rendered page already shows results.
 * `children` is the introduction above the search, which stays server-rendered beside the map.
 */
export function PageSearch({ children }: { children: ReactNode }) {
  /** What the field shows. While the demo types, the results wait for the whole query. */
  const [text, setText] = useState(FIRST_QUERY);
  const [query, setQuery] = useState(FIRST_QUERY);
  const [active, setActive] = useState<number | null>(null);
  const [pointed, setPointed] = useState<Passage | null>(null);
  const [touched, setTouched] = useState(false);
  const hits = useMemo(() => search(query, RESULTS), [query]);

  const area = useRef<HTMLDivElement>(null);
  const demo = useDemo(area, DEMO, (typed, done) => {
    setText(typed);
    if (done) {
      setQuery(typed);
      setTouched(true);
    }
  });

  /** Any use of the search ends the demo. */
  const takeOver = () => {
    demo.stop();
    if (demo.playing) setText(query);
  };

  const ask = (next: string) => {
    demo.stop();
    setText(next);
    setQuery(next);
    setTouched(true);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (hits[0]) goTo(hits[0].passage.id);
  };

  return (
    <div ref={area} className="grid gap-x-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center">
      <div className="flex min-w-0 flex-col gap-4">
        {children}
        <form role="search" onSubmit={onSubmit} className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-4 text-note text-fg-secondary">
            <label htmlFor="page-search">
              Search this page. BM25 ranks its {passages.length} passages in your browser.
            </label>
            {/* Keeps its place while hidden, so the label doesn't rewrap. */}
            <button
              type="button"
              onClick={takeOver}
              className={`${demo.playing ? "" : "invisible"} shrink-0 cursor-pointer text-fg-soft underline decoration-fg-muted underline-offset-4 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
            >
              Stop demo
            </button>
          </div>
          <input
            id="page-search"
            type="search"
            value={text}
            onChange={(event) => ask(event.target.value)}
            onFocus={(event) => {
              demo.stop();
              event.target.select();
            }}
            autoComplete="off"
            enterKeyHint="go"
            className="h-13 w-full rounded-lg border border-line-strong bg-surface px-4 text-lg text-fg outline-none transition-colors hover:border-fg-muted focus:border-accent"
          />
        </form>

        <p className="text-note text-fg-secondary">
          Or try{" "}
          {EXAMPLES.map((example, i) => (
            <span key={example}>
              {i > 0 && (i === EXAMPLES.length - 1 ? " or " : ", ")}
              <button
                type="button"
                onClick={() => ask(example)}
                className="cursor-pointer text-fg-soft underline decoration-fg-muted underline-offset-4 transition-colors hover:text-fg hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {example}
              </button>
            </span>
          ))}
          .
        </p>

        {/* Silent while the demo plays, so a screen reader hears only the visitor's own searches. */}
        <p role="status" className="sr-only">
          {demo.playing || !touched ? "" : hits.length === 1 ? "1 passage found" : `${hits.length} passages found`}
        </p>

        {/* The minimum height is three two-line results, so typing doesn't move the page. */}
        <div className="min-h-[15.5rem] md:min-h-[14rem]">
          {hits.length > 0 ? (
            <ol onMouseLeave={() => setActive(null)}>
              {hits.map((hit, i) => (
                <li
                  key={`${query}:${hit.passage.id}`}
                  style={{ animationDelay: `${i * 70}ms` }}
                  className={`border-b border-line last:border-b-0 ${touched ? "hit-in" : ""}`}
                >
                  <a
                    href={`#${hit.passage.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(hit.passage.id);
                    }}
                    onMouseMove={(event) => {
                      // New results can slide under a resting mouse, which doesn't count as use.
                      if (!event.movementX && !event.movementY) return;
                      takeOver();
                      setActive(i);
                    }}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    className="group flex flex-col gap-0.5 py-3 focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="text-[0.8125rem] text-fg-secondary">
                      <Marked text={hit.passage.label} matched={hit.matched} />
                    </span>
                    <span className="line-clamp-2 text-note text-fg-soft transition-colors group-hover:text-fg">
                      <Marked text={hit.passage.text} matched={hit.matched} />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          ) : (
            <p className="py-3 text-note text-fg-soft">
              {query.trim()
                ? "No passage has those words. This search matches words, not meaning."
                : "Type a word that might be on this page."}
            </p>
          )}
        </div>
      </div>

      <figure className="hidden flex-col gap-3 lg:flex">
        <PassageMap
          hits={hits}
          active={active}
          animated={touched}
          pointed={pointed}
          onPoint={(passage) => {
            takeOver();
            setPointed(passage);
          }}
          onOpen={goTo}
          className="h-auto w-full"
        />
        {/* Room for three lines, so pointing at a dot doesn't move the map. */}
        <figcaption className="min-h-[3.75rem] text-center text-[0.8125rem] leading-5 text-fg-secondary">
          {pointed ? (
            <span className="line-clamp-3">
              <span className="text-fg">{pointed.label}.</span> {pointed.text}
            </span>
          ) : (
            "Each bright dot is a passage. The lines go to the best matches. Point at a dot to read it, click to go there."
          )}
        </figcaption>
      </figure>
    </div>
  );
}
