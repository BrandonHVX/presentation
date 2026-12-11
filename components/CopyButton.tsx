"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = false;
    }
    setState(ok ? "done" : "failed");
    setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button type="button" className={`copy${state === "done" ? " done" : ""}`} onClick={copy}>
      {state === "done" ? "Copied" : state === "failed" ? "Select the text to copy" : "Copy caption"}
    </button>
  );
}
