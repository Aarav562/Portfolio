import type { Passage } from "@/content/passages";

/** A small BM25 index. The page has about 30 passages, so building it takes well under a millisecond. */

const STOP_WORDS = new Set(
  "a about an and any are as at be been by can did do does for from had has have he her his how i i'm if in is it its me my of on or our she so than that the their them then there these they this to was we were what when where which while who why will with you your aarav aarav's use uses used using".split(
    " ",
  ),
);

/** Longest first. A suffix is cut only when at least three letters stay. */
const SUFFIXES = ["ations", "ation", "ating", "ated", "ates", "ate", "ings", "ing", "als", "al", "ers", "er", "ed", "es", "s", "e"];

export const WORD = /[a-z0-9]+(?:'[a-z]+|\+\+)?/gi;

/** "citations", "cited" and "cites" all become "cit"; "overfitting" becomes "overfit". */
export function stem(word: string) {
  const w = word.toLowerCase();
  const suffix = SUFFIXES.find((s) => w.endsWith(s) && w.length - s.length >= 3);
  const root = suffix ? w.slice(0, -suffix.length) : w;
  return root.length > 3 ? root.replace(/([bdgklmnprt])\1$/, "$1") : root;
}

const terms = (text: string) =>
  (text.match(WORD) ?? []).filter((w) => !STOP_WORDS.has(w.toLowerCase())).map(stem);

export type Hit = { passage: Passage; score: number; matched: Set<string> };

const K1 = 1.2;
const B = 0.75;

export function createIndex(passages: Passage[]) {
  const docs = passages.map((passage) => {
    const counts = new Map<string, number>();
    const all = terms(`${passage.label} ${passage.keywords ?? ""} ${passage.text}`);
    for (const t of all) counts.set(t, (counts.get(t) ?? 0) + 1);
    return { passage, counts, length: all.length };
  });
  const averageLength = docs.reduce((sum, d) => sum + d.length, 0) / docs.length;

  const documentFrequency = new Map<string, number>();
  for (const { counts } of docs)
    for (const t of counts.keys()) documentFrequency.set(t, (documentFrequency.get(t) ?? 0) + 1);
  const vocabulary = [...documentFrequency.keys()];

  /**
   * Keeps results steady while a word is being typed. An unknown word stands for the words it begins ("postg"),
   * or for a known root plus the start of a suffix ("citat" on the way to "citations").
   */
  const expand = (t: string) => {
    if (documentFrequency.has(t)) return [t];
    if (t.length < 3) return [];
    return vocabulary.filter(
      (v) =>
        v.startsWith(t) ||
        (v.length >= 3 && t.startsWith(v) && SUFFIXES.some((s) => s.startsWith(t.slice(v.length)))),
    );
  };

  return function search(query: string, limit: number): Hit[] {
    const queryTerms = new Set(terms(query).flatMap(expand));
    return docs
      .map(({ passage, counts, length }) => {
        let score = 0;
        const matched = new Set<string>();
        for (const t of queryTerms) {
          const tf = counts.get(t);
          if (!tf) continue;
          matched.add(t);
          const df = documentFrequency.get(t)!;
          const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
          score += (idf * tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * length) / averageLength));
        }
        return { passage, score, matched };
      })
      .filter((hit) => hit.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  };
}
