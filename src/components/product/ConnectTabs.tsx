"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MCP_CONNECT } from "@/lib/mcp-tools";

/** The connect steps for each app, one app at a time, like n8n's "How to connect your AI app" block. */
export function ConnectTabs({ url }: { url: string }) {
  return (
    <Tabs defaultValue={MCP_CONNECT[0]!.app} className="ct gap-4">
      <TabsList aria-label="Connect an app" className="w-full flex-wrap justify-start gap-1.5 bg-transparent p-0 group-data-[orientation=horizontal]/tabs:h-auto">
        {MCP_CONNECT.map((x) => (
          <TabsTrigger
            key={x.app}
            value={x.app}
            className="h-auto flex-none cursor-pointer rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--soft)] data-[state=active]:bg-[var(--ink)] data-[state=active]:text-white data-[state=active]:shadow-none"
          >
            {x.app}
          </TabsTrigger>
        ))}
      </TabsList>
      {MCP_CONNECT.map((c) => (
        <TabsContent key={c.app} value={c.app} className="ct-panel">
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
        </TabsContent>
      ))}
    </Tabs>
  );
}
