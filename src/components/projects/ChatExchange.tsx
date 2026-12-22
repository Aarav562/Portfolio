import { InView } from "@/components/ui/InView";

/** A follow-up question and the API's answer, from the example in the project's README. The answer arrives line by line. */
const question = "Which room is it in?";
const response = `{
  "answer": "The Pinewood orientation takes place in Room 27.",
  "sources": [{
    "filename": "guide.txt",
    "chunk_index": 0
  }],
  "booking_status": null
}`;

export function ChatExchange() {
  return (
    <figure className="flex flex-col gap-3">
      <InView className="rounded-lg bg-surface p-5">
        <p className="text-note text-fg-secondary">
          After asking when orientation starts:
        </p>
        <p className="mt-1 text-fg">{question}</p>
        <pre className="mt-5 whitespace-pre-wrap font-mono text-[0.8125rem] leading-relaxed text-fg-soft">
          <code>
            {response.split("\n").map((line, i) => (
              <span key={i} className="line-in block" style={{ transitionDelay: `${300 + i * 90}ms` }}>
                {line}
              </span>
            ))}
          </code>
        </pre>
      </InView>
      <figcaption className="text-note text-fg-secondary">
        &ldquo;It&rdquo; is resolved from the conversation, and the answer cites its
        chunk. The document id is left out here.
      </figcaption>
    </figure>
  );
}
