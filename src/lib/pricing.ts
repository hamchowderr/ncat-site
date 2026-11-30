/**
 * Everything the pricing page says, in one place, so every variant on /pricing/lab and the
 * recommended /pricing show the same facts. The plans, free options and comparison rows are the
 * live page's own words (takewon.com/pricing, read 2026-11-28), with the lowercase name and the
 * owner's server wording applied.
 */

/** Shown in place of the founding price until the owner sets it. Never struck through. */
export const FOUNDING_PRICE = "[FOUNDING_PRICE]";
export const LIST_PRICE = 1500;
export const LIST_PRICE_LABEL = "$1,500";
/** Mon Nov 30, 11:59 PM Pacific (PST is UTC−8). */
export const FOUNDING_ENDS_AT = "2026-12-01T07:59:59Z";
export const FOUNDING_ENDS_LABEL = "Mon Nov 30, 11:59 PM PT";

export const SERVER_LINE = "Runs on your own computer, or on a server you own.";
/** What the one-time purchase is (owner, 2026-11-28): the code, never where it runs. */
export const PURCHASE_LINE = "The one-time purchase gets you takewon itself: the code.";

export const HERO_TITLE = "Pay once. Own your version.";
export const HERO_LEDE =
  "After every talk I heard the same thing: creators don’t want to rent one more tool. So this is a one-time purchase, not a subscription. The engine underneath is free and open source, so you never pay for processing, only for the fine-tuned shell that runs it.";

export const SELF = [
  "Your own version of the platform",
  "Runs on your own computer, or on a server you own",
  "The agent that sets up your automations, plus templates, the canvas, files and outputs",
  "Unlimited runs, no meter",
  "Team workspace, brand set once, approvals and alerts",
  "Export to Premiere Pro, DaVinci Resolve, Final Cut Pro and CapCut",
  "One price for your whole team, whatever its size",
  "A licence key for the paid features: team members, more than one team, approvals and client review",
  "Updates included, for now",
  "A 4-week group cohort with Chowderr to build out your version",
] as const;

export const SELF_PLAN = {
  name: "Self-hosted",
  status: "Beta",
  price: "One-time purchase",
  desc: `takewon and the cohort come together as one purchase. ${SERVER_LINE}`,
  cta: "Join the beta",
} as const;

export const HOSTED = ["Everything in self-hosted", "No server to set up or maintain", "Starting credits included, for now", "Pay for what you process with credits"] as const;

export const HOSTED_PLAN = {
  name: "Hosted",
  status: "Beta",
  price: "Credits",
  tba: "Details coming",
  desc: "Don’t want to run it yourself? We run it for you. It’s what beta testers use today.",
  cta: "Tell me you’re interested",
} as const;

export const RUNGS = [
  {
    name: "The editing engine",
    status: "Free",
    text: "The NCA Toolkit, the free open-source engine under takewon. Run it on your own computer or a server you own and we help you set it up by email, beta testers included; during the beta you can use ours.",
  },
  { name: "social-clips", status: "Free", text: "A smaller version of the idea that you clone and run yourself. A good first step if you are not ready for takewon." },
  { name: "Video editing skills", status: "Price to be announced", text: "A plugin for Claude Code and other agents: cut silences, add captions, reframe to vertical and join clips, right on your computer." },
] as const;

export const COMPARE_TITLE = "Compared with a typical clipping app";
export const COMPARE: readonly (readonly [string, string, string])[] = [
  ["How you pay", "Monthly, forever", "Once"],
  ["Per-minute or per-credit fees", "Yes", "None when self-hosted"],
  ["Runs on its own for every new upload", "Only through an API or another tool", "Yes, that’s the point"],
  ["AI sets up the automation for you", "No", "Yes"],
  ["AI runs on every video you edit", "Yes, and you pay for it", "No, plain editing steps"],
  ["A visual canvas of every automation", "No", "Yes"],
  ["Approval steps before anything goes out", "No", "Yes"],
  ["Price goes up with team size", "Yes, per seat", "No, one price"],
  ["Read and change the code", "No", "Yes, it’s source-available"],
  ["Files in your own storage", "No", "Yes, when self-hosted"],
  ["Hands-on help building your version", "Support tickets", "4-week group cohort with Chowderr"],
  ["An agent you own and control", "No", "Yes"],
  ["Add your own skills", "No", "Yes"],
  ["Choose the AI model", "No", "Yes, on your own API key"],
  ["Your own harness", "No", "Yes"],
];
/** The same rows, grouped by what they are about, for the grouped comparison. */
export const COMPARE_GROUPS: { title: string; rows: number[] }[] = [
  { title: "How you pay", rows: [0, 1, 7] },
  { title: "How it runs", rows: [2, 3, 4, 5, 6] },
  { title: "What you own", rows: [8, 9] },
  { title: "Help", rows: [10] },
  { title: "Your own agent", rows: [11, 12, 13, 14] },
];

/**
 * Status chips on "What you get". Wording from the 42 board's direction B where it had one
 * (Beta, On purchase, Live before checkout opens, Starts [TAKEWON COHORT START], Not built yet);
 * Everything a buyer gets as part of the offer is "Included" (owner, 2026-11-28); software features keep
 * the state the site records (Beta, Not built yet).
 */
export type Status = "Included" | "Ready" | "Beta" | "On purchase" | "Being built" | "Live before checkout opens" | "Starts [TAKEWON COHORT START]" | "Coming" | "Not built yet" | "[status]";

/** What fills a part's picture: a recording, a captured screen, a drawn scene from the home page, or an illustration drawn in code. */
export type Media =
  | { kind: "video"; src: string; poster?: string; label: string }
  | { kind: "image"; src: string; label: string }
  | { kind: "scene"; name: "chat" | "clients" | "files" | "tours" }
  | { kind: "art"; name: "repo" | "updates" | "licence" | "setup" | "cohort" | "ffmpeg" | "guarantee" | "skills" };

/** What a Claude plan costs a year per person (claude.com/pricing, read 2026-11-28). */
export const AI_PLANS = [
  { id: "pro", name: "Claude Pro", perYear: 200, note: "$200 billed once a year" },
  { id: "max", name: "Claude Max", perYear: 1200, note: "from $100 a month" },
] as const;
export const AI_PLAN_SOURCE = "Claude Pro is $200 a year billed up front, Claude Max starts at $100 a month (claude.com/pricing). Each person editing needs their own plan. Tools sold on top of the plan are not counted.";
export const TAKEWON_CALC_NOTE = "One price for your whole team, whatever its size. Shown at the $1,500 list price; the founding price is lower.";

export const PRICING_FAQ: { q: string; a: string }[] = [
  { q: "Is it out yet?", a: "Not yet. takewon is working and in testing now. Join the beta and you’ll be first to try it." },
  { q: "Where do beta testers run it?", a: "Beta testers use takewon at app.takewon.com. The engine behind it, the free NCA Toolkit, is best run on your own computer or a server you own, and we'll help you set it up; during the beta you can use ours. The one-time purchase gets you takewon itself: the code." },
  { q: "What is the founding price?", a: `${FOUNDING_PRICE}, paid once, until ${FOUNDING_ENDS_LABEL}. After that takewon is ${LIST_PRICE_LABEL}, paid once.` },
  {
    q: "If the editing engine is free, what am I paying for?",
    a: "The shell around it. The engine underneath is free and open source: it cuts, captions, transcribes and reframes video through an API, but it has no screens and nothing that runs on its own. We built the fine-tuned shell that makes it run your content. You never pay for the processing itself.",
  },
  { q: "What does “own it” mean?", a: "You pay once and get a licence key for your own copy. takewon is source-available: anyone can read the code and run its core for their own business. The key unlocks the paid features: team members, more than one team, approvals and client review. For now, updates are included. The price doesn’t change with the size of your team." },
  { q: "Can I read and change the code?", a: "Yes. takewon is source-available, not open source. Under the Sustainable Use License you can read every line, change it and run it for your own business, but you can’t resell it or host it for others. Paid features need a licence key or a hosted plan." },
  { q: "Where does it run?", a: "On your own computer, or on a server you own. Automations run while that machine is on, so one that stays on runs them while you sleep." },
  { q: "How does setup help work?", a: "By email, until it runs. The address arrives in your purchase email." },
  { q: "What about the hosted version?", a: "It is what beta testers use today, at app.takewon.com: we run takewon for you. You will pay for what you process with credits, with starting credits included for now. Details are coming." },
  { q: "Can I finish a clip in my own editor?", a: "Yes. An Export for editors step makes timelines for Premiere Pro, DaVinci Resolve and Final Cut Pro with every cut adjustable, plus CapCut-ready clip packs, because CapCut can’t import a timeline. Caption files come with them." },
  { q: "Do I need n8n?", a: "No. Automations run inside the shell itself. If you already use n8n, it can still start an automation." },
];

/**
 * Your own content factory with an agent you own and control (owner, 2026-11-28). Facts only from the
 * app repo (hamchowderr/takewon origin/main, packages/agent): helper agents, SKILL.md skills,
 * the knowledge guide, the model picked per team on your own key, memory, the MCP server, agent prompts.
 */
export const AGENT_TITLE = "Your own content factory. Your own agent.";
export const AGENT_LEDE = "takewon comes with its own agent, inside your own copy. It is your harness: you decide what it knows, which skills it has and which model it runs on.";
export const AGENT_POINTS: { id: string; title: string; text: string }[] = [
  { id: "skills", title: "Add skills", text: "Every folder with a SKILL.md is a skill the agent loads only when a job needs it. It ships with FFmpeg editing skills; add a folder to add a skill." },
  { id: "guide", title: "Edit its guide", text: "Its guide is a set of markdown pages you edit. Every chat reads them." },
  { id: "model", title: "Pick the model", text: "Choose Anthropic Claude or OpenAI models for each team in Settings, Agent, on your own API key." },
  { id: "memory", title: "It remembers", text: "The agent keeps memory of your team’s work between chats." },
  { id: "mcp", title: "Connect other AI apps", text: "An MCP server lets the AI apps you already use work with it." },
  { id: "agents", title: "Add your own agents", text: "Helper agents for code, data, research, review and writing come with it, plus prompts for building new ones, all in the code you own." },
];
export const HELPER_AGENTS = ["code", "data", "research", "review", "writing"] as const;
