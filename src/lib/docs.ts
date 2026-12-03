/**
 * The buyer docs. Every page is on this site; nothing links out to the code repository
 * (Chowderr, 2026-11-27; the code is source-available since 2026-11-29). Content is adapted in plain words from the app's own
 * guides (docs/self-hosting.md, docs/desktop-app.md, docs/webhooks.md, docs/install-with-ai.md).
 */

/** The date the docs pages last changed. */
export const DOCS_UPDATED = "2026-12-03";

export type DocLink = { path: string; title: string; what: string };
export type DocGroup = { id: string; title: string; docs: DocLink[] };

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

/** The two prompts, copied word for word from the app's docs/install-with-ai.md. */
export const LOCAL_PROMPT = `Install takewon on this computer. Follow "Path 1: Your Own Computer" in
docs/install-with-ai.md of the GitHub repository hamchowderr/takewon, in order, and
check each step before the next.

Read the guide first. If you cannot open
https://github.com/hamchowderr/takewon/blob/main/docs/install-with-ai.md, install the
GitHub CLI (step 1.3), ask me to sign in to it (step 1.4), then read it with:
  gh api repos/hamchowderr/takewon/contents/docs/install-with-ai.md -H "Accept: application/vnd.github.raw"

Rules:
- Never print, echo, log or repeat a secret: keys, tokens, passwords, the admin key.
  Check that a secret is set by its name and length only.
- When a step needs a key only I have, ask me to type it into the app or the file
  myself. Never ask me to paste a secret into this chat.
- Stop and tell me plainly if the computer is below the minimum, or if a step fails.
  Do not guess a fix that is not in the guide.
- Tell me before you run anything with sudo or as administrator.`;

export const SERVER_PROMPT = `Install takewon on my Linux server <user>@<server address>. Follow "Path 2: A Cloud
Server" in docs/install-with-ai.md of the GitHub repository hamchowderr/takewon, in
order, and check each step before the next. Run the server's commands over SSH.

Read the guide first. If you cannot open
https://github.com/hamchowderr/takewon/blob/main/docs/install-with-ai.md, install the
GitHub CLI on this computer, ask me to sign in to it, then read it with:
  gh api repos/hamchowderr/takewon/contents/docs/install-with-ai.md -H "Accept: application/vnd.github.raw"

Rules:
- Never print, echo, log or repeat a secret: keys, tokens, passwords, the admin key.
  Check that a secret is set by its name and length only.
- When a step needs a key only I have, ask me to type it into the file on the server
  myself (over SSH). Never ask me to paste a secret into this chat.
- Stop and tell me plainly if the server is below the minimum, or if a step fails.
  Do not guess a fix that is not in the guide.
- Tell me before you run anything with sudo, and before you change the firewall.`;
