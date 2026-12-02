"use client";

import { useState } from "react";
import { MCP_CONNECT } from "@/lib/mcp-tools";

/** The connect steps for each app, one app at a time, like n8n's "How to connect your AI app" block. */
export function ConnectTabs({ url }: { url: string }) {
  const [on, setOn] = useState(0);
  const c = MCP_CONNECT[on]!;
  // arrow keys move between tabs, as the ARIA tabs pattern expects
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (on + step + MCP_CONNECT.length) % MCP_CONNECT.length;
    setOn(next);
    document.getElementById(`ct-tab-${next}`)?.focus();
  };
  return (
    <div className="ct">
      <div className="ct-tabs" role="tablist" aria-label="Connect an app" onKeyDown={onKey}>
        {MCP_CONNECT.map((x, i) => (
          <button key={x.app} type="button" role="tab" id={`ct-tab-${i}`} aria-selected={i === on} aria-controls="ct-panel" tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>
            {x.app}
          </button>
        ))}
      </div>
      <div className="ct-panel" id="ct-panel" role="tabpanel" aria-labelledby={`ct-tab-${on}`}>
        <p className="ct-url">
          The address: <code>{url}</code>
        </p>
        <ol>
          {c.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        {c.code && (
          <p>
            For Claude Code, run <code>{c.code(url)}</code>.
          </p>
        )}
      </div>
    </div>
  );
}
