import { Fragment, type ReactNode } from "react";
import { profileUrl, type Cta } from "@/lib/study";

const CUT = 125; // characters Instagram shows before "more" (approximate; Instagram publishes no exact number)
const ASKS = { comment: "Comment", share: "Share" };

export function At({ handle }: { handle: string }) {
  return (
    <a className="at" href={profileUrl(handle)}>
      @{handle}
    </a>
  );
}

/** A tiny markup: `quoted caption text` becomes <q>. */
export function Inline({ text }: { text: string }) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <q className="cap" key={i}>
        {part}
      </q>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Make each referenced @handle a link to that profile. */
export function WithHandles({ text, handles = [] }: { text: string; handles?: string[] }) {
  if (!handles.length) return text;
  const esc = handles.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const parts = text.split(new RegExp(`@(${esc})(?!\\.?[A-Za-z0-9_])`));
  return parts.map((part, i) => (i % 2 ? <At handle={part} key={i} /> : <Fragment key={i}>{part}</Fragment>));
}

/** Roughly what the feed shows before "more": the first line, up to CUT characters. */
function splitSeen(text: string): [string, string] {
  const chars = Array.from(text);
  const firstBreak = chars.indexOf("\n");
  const limit = firstBreak === -1 ? CUT : Math.min(CUT, firstBreak);
  if (chars.length <= limit) return [text, ""];
  let cut = limit;
  if (limit !== firstBreak) {
    const space = chars.lastIndexOf(" ", limit);
    if (space > 0) cut = space;
  }
  return [chars.slice(0, cut).join(""), chars.slice(cut).join("")];
}

/** Wrap each call to action in a labeled highlight, and link the profiles the text names. */
function Marked({ text, cta, handles }: { text: string; cta: Cta[]; handles: string[] }) {
  let pieces: ReactNode[] = [text];
  cta.forEach((c, ci) => {
    let done = false;
    pieces = pieces.flatMap<ReactNode>((piece): ReactNode[] => {
      if (done || typeof piece !== "string") return [piece];
      const at = piece.indexOf(c.text);
      if (at === -1) return [piece];
      done = true;
      return [
        piece.slice(0, at),
        <mark className={`ask ${c.kind}`} data-ask={ASKS[c.kind]} key={`ask-${ci}`}>
          <WithHandles text={c.text} handles={handles} />
        </mark>,
        piece.slice(at + c.text.length),
      ];
    });
  });
  return pieces.map((piece, i) =>
    typeof piece === "string" ? <WithHandles text={piece} handles={handles} key={i} /> : piece,
  );
}

export function Caption({ text, cta = [], handles = [] }: { text: string; cta?: Cta[]; handles?: string[] }) {
  const [shown, rest] = splitSeen(text);
  return (
    <>
      <span className="seen">
        <Marked text={shown} cta={cta} handles={handles} />
      </span>
      {rest && (
        <>
          <span className="cut" aria-hidden="true" />
          <span className="unseen">
            <Marked text={rest} cta={cta} handles={handles} />
          </span>
        </>
      )}
    </>
  );
}
