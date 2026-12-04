/**
 * The buyer docs. Every page is on this site; nothing links out to the code repository
 * (Chowderr, 2026-11-27; the code is source-available since 2026-11-29). Content is adapted in plain words from the app's own
 * guides (docs/self-hosting.md, docs/desktop-app.md, docs/webhooks.md, docs/install-with-ai.md).
 */

import using from "../../content/docs/(using)/meta.json";
import selfHosting from "../../content/docs/self-hosting/meta.json";

/** A section's page addresses, in its sidebar order. */
const section = (base: string, pages: string[]) =>
  pages.filter((p) => !p.startsWith("---")).map((p) => (p === "index" ? base : `${base}/${p}`));

/** Every buyer doc, in the order a buyer meets them. The index and the sitemap read this list. */
export const DOC_GROUPS: DocGroup[] = [
  {
    id: "start",
    title: "Before you start",
    docs: [
      { path: "/docs/editions", title: "Choose how to use takewon", what: "Hosted or your own copy, and the free Community edition or the paid licence key." },
      { path: "/docs/requirements", title: "What you need", what: "The computer it needs, the storage, the model key and the addresses." },
    ],
  },
  {
    id: "install",
    title: "Install",
    docs: [
      { path: "/docs/install", title: "Install on your own computer", what: "The desktop app sets takewon up on your computer and keeps it running." },
      {
        path: "/docs/install-server",
        title: "Install on a server you own",
        what: "A Linux server you rent, so automations keep running while your own computer is off.",
      },
      {
        path: "/docs/install-with-ai",
        title: "Install with your AI agent",
        what: "Two prompts to paste into Claude Code, Codex or Cursor: one for your computer, one for a server you own.",
      },
    ],
  },
  {
    id: "run",
    title: "Run and connect",
    docs: [
      { path: "/docs/webhooks", title: "Start automations from other apps", what: "Webhooks from n8n, a script or a form, and sending files on from a run." },
      {
        path: "/docs/ai-apps",
        title: "Use takewon from AI apps",
        what: "Connect Claude, ChatGPT, Cursor, n8n or any app that speaks MCP, then run automations from the chat.",
      },
      { path: "/docs/zoom", title: "Bring in Zoom recordings", what: "Connect Zoom so cloud recordings come into the Library by themselves, and how to disconnect." },
      { path: "/docs/slack", title: "Use takewon in Slack", what: "Add takewon to Slack, ask the agent, send it videos, and get review activity and alerts there." },
      { path: "/docs/discord", title: "Use takewon in Discord", what: "Add the agent to your Discord server, ask it, send it files, and get review activity and alerts there." },
      { path: "/docs/telegram", title: "Use takewon in Telegram", what: "Link your Telegram, ask the agent, send it files, and get alerts with Approve and Send back." },
    ],
  },
  {
    id: "keep",
    title: "Look after it",
    docs: [
      { path: "/docs/updating", title: "Updating and backups", what: "Get the newest version, and keep a copy of everything that matters." },
      { path: "/docs/uninstall", title: "Uninstalling", what: "Remove takewon and its data from a computer or a server." },
      { path: "/docs/help", title: "Getting help", what: "Help with setting up and making sure everything runs, and fixes for common problems." },
    ],
  },
];

export const DOC_PATHS: string[] = ["/docs", ...DOC_GROUPS.flatMap((g) => g.docs.map((d) => d.path))];

/** The computer minimum, from "What to start with" in the app's self hosting guide. */
export const MACHINE: { part: string; smallest: string; team: string }[] = [
  { part: "Processor", smallest: "4 cores", team: "8 cores" },
  { part: "Memory", smallest: "8 GB", team: "16 GB or more" },
  { part: "Disk", smallest: "60 GB SSD free", team: "100 GB SSD or more" },
];
