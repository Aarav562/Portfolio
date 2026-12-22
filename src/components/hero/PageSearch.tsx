"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { passages } from "@/content/passages";
import { WORD, createIndex, stem, type Hit } from "@/lib/search";
import { PassageMap } from "./PassageMap";

const search = createIndex(passages);
const RESULTS = 3;
const FIRST_QUERY = "How do you test retrieval?";
const EXAMPLES = ["overfitting", "FastAPI", "internships"];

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
  const [query, setQuery] = useState(FIRST_QUERY);
  const [active, setActive] = useState<number | null>(null);
  const hits = useMemo(() => search(query, RESULTS), [query]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (hits[0]) goTo(hits[0].passage.id);
  };

  return (
    <div className="grid gap-x-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center">
      <div className="flex min-w-0 flex-col gap-4">
        {children}
        <form role="search" onSubmit={onSubmit} className="flex flex-col gap-2.5">
          <label htmlFor="page-search" className="text-note text-fg-secondary">
            Search this page. BM25 ranks its {passages.length} passages in your browser.
          </label>
          <input
            id="page-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={(event) => event.target.select()}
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
                onClick={() => setQuery(example)}
                className="cursor-pointer text-fg-soft underline decoration-fg-muted underline-offset-4 transition-colors hover:text-fg hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {example}
              </button>
            </span>
          ))}
          .
        </p>

        <p role="status" className="sr-only">
          {hits.length === 1 ? "1 passage found" : `${hits.length} passages found`}
        </p>

        {/* The minimum height is three two-line results, so typing doesn't move the page. */}
        <div className="min-h-[15.5rem] md:min-h-[14rem]">
          {hits.length > 0 ? (
            <ol onMouseLeave={() => setActive(null)}>
              {hits.map((hit, i) => (
                <li key={hit.passage.id} className="border-b border-line last:border-b-0">
                  <a
                    href={`#${hit.passage.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(hit.passage.id);
                    }}
                    onMouseEnter={() => setActive(i)}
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
        <PassageMap hits={hits} active={active} animated={query !== FIRST_QUERY} className="h-auto w-full" />
        <figcaption className="text-center text-[0.8125rem] text-fg-secondary">
          Each bright dot is a passage. The lines go to the best matches.
        </figcaption>
      </figure>
    </div>
  );
}
