"use client";

import { useState } from "react";

/** A block of commands or a prompt, with a button that copies it. */
export function DocCode({ code, label }: { code: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2000);
  }

  return (
    <figure className="doc-code">
      <figcaption>
        <span>{label}</span>
        <button type="button" className="doc-copy" onClick={copy} aria-label={`Copy ${label}`}>
          {state === "copied" ? "Copied" : state === "failed" ? "Select and copy" : "Copy"}
        </button>
      </figcaption>
      {/* a block that scrolls sideways must be reachable by keyboard (WCAG 2.1.1) */}
      <pre tabIndex={0} aria-label={label}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
