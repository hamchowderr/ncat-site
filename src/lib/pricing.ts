/**
 * Everything the pricing page says, in one place, so every variant on /pricing/lab and the
 * recommended /pricing show the same facts. The plans, free options and comparison rows are the
 * live page's own words (takewon.com/pricing, read 2026-11-28), with the lowercase name and the
 * owner's server wording applied.
 */

import { CODE_URL } from "@/lib/contact";

/** Shown in place of the founding price until the owner sets it. Never struck through. */
export const FOUNDING_PRICE = "[FOUNDING_PRICE]";
export const LIST_PRICE = 1500;
export const LIST_PRICE_LABEL = "$1,500";
/** Mon Nov 30, 11:59 PM Pacific (PST is UTC−8). */
export const FOUNDING_ENDS_AT = "2026-12-01T07:59:59Z";
export const FOUNDING_ENDS_LABEL = "Mon Nov 30, 11:59 PM PT";

export const SERVER_LINE = "Runs on your own computer, or on a server you own.";
/** What the one-time purchase is (owner, 2026-11-28): the code, never where it runs. */
export const PURCHASE_LINE = "The one-time purchase is a licence key that turns on the paid features in your own copy.";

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
    name: "Community edition",
    status: "Free",
    text: "takewon's core, free under the Sustainable Use License. Get the code on GitHub and run it on your own computer or a server you own, one person per team. The licence key adds team members, more teams, approvals and client review.",
    link: { label: "Get the code on GitHub", href: CODE_URL },
  },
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

const feature = (name: string, label: string): Media => ({ kind: "video", src: `/media/features/${name}.mp4`, poster: `/media/features/${name}.jpg`, label });
const image = (src: string, label: string): Media => ({ kind: "image", src, label });
const scene = (name: "chat" | "clients" | "files" | "tours"): Media => ({ kind: "scene", name });
const art = (name: "repo" | "updates" | "licence" | "setup" | "cohort" | "ffmpeg" | "guarantee" | "skills"): Media => ({ kind: "art", name });

export const GET_GROUPS = ["The software", "What it does", "Getting it running", "Learning it", "Guarantee"] as const;
export type GetGroup = (typeof GET_GROUPS)[number];

/**
 * Everything you get, once each: direction B's list (the owner liked it), every feature the site
 * already shows (the home page sections and their recordings), and the offer items from the brief.
 */
export const GET: { group: GetGroup; title: string; text: string; status: Status; media: Media }[] = [
  {
    group: "The software",
    title: "Your own copy of takewon",
    text: "Runs on your own Mac, Windows or Linux computer through the desktop app, or on a server you own. Automations run while that machine is on.",
    status: "Beta",
    media: { kind: "video", src: "/media/live-run.mp4", poster: "/media/live-run.jpg", label: "A run in takewon: each step lights up as it finishes" },
  },
  { group: "The software", title: "Unlimited runs, no meter", text: "Plain editing steps use no AI, so there is no AI fee per video.", status: "Beta", media: feature("runs", "The runs page") },
  { group: "The software", title: "One price for your whole team", text: "Team workspace, brand set once, approvals and alerts.", status: "Beta", media: feature("review", "The review room") },
  {
    group: "The software",
    title: "Your own agent and skills",
    text: "An agent inside your own copy: add skills as folders, edit its guide, pick the model on your own API key, and connect other AI apps.",
    status: "Included",
    media: art("skills"),
  },
  { group: "The software", title: "The full source code", text: "Read and change every line. takewon is source-available, and your licence key unlocks the paid features.", status: "Included", media: art("repo") },
  { group: "The software", title: "Updates", text: "Updates are included, for now.", status: "Included", media: art("updates") },
  { group: "The software", title: "A written licence for client work", text: "A written licence that lets you run takewon for your clients.", status: "Included", media: art("licence") },
  {
    group: "What it does",
    title: "Start from a ready-made automation",
    text: "Starter automations for clips, captions, transcripts or audio: pick one and switch it on. Every step sits on a canvas you can read and change.",
    status: "Included",
    media: feature("templates", "Starting an automation from a template"),
  },
  {
    group: "What it does",
    title: "The agent that sets up your automations",
    text: "Describe the job; the agent builds the automation from plain editing steps, tests it on a real recording and turns it on when you say so.",
    status: "Beta",
    media: { kind: "video", src: "/media/agent-builds.mp4", poster: "/media/agent-builds.jpg", label: "The agent building an automation" },
  },
  {
    group: "What it does",
    title: "Every new recording runs by itself",
    text: "An automation starts when a file is uploaded, lands in a watched folder, a schedule comes round or another tool calls it with a webhook.",
    status: "Beta",
    media: feature("runs", "Runs starting on their own"),
  },
  { group: "What it does", title: "On a schedule, in your time zone", text: "Run it every morning or every Friday at 9. The canvas shows what starts it and when it last ran.", status: "Beta", media: feature("schedule", "A scheduled automation") },
  {
    group: "What it does",
    title: "Meeting recordings come in by themselves",
    text: "Connect Zoom, Google Meet or Microsoft Teams once. When a recorded meeting ends, its video lands in Uploads and starts your automation.",
    status: "Beta",
    media: feature("zoom", "A meeting recording arriving in Uploads"),
  },
  {
    group: "What it does",
    title: "A clip for every feed",
    text: "Vertical clips that keep whoever is talking in frame, moving gently when they move and switching when someone else speaks.",
    status: "Beta",
    media: feature("follow", "A vertical clip following the speaker"),
  },
  {
    group: "What it does",
    title: "Best moments and chapters",
    text: "Chapters and show notes for a YouTube description, and the strongest moments as clips, each starting and ending on whole words.",
    status: "Beta",
    media: feature("moments", "Best moments and chapters"),
  },
  {
    group: "What it does",
    title: "Your own steps",
    text: "When no ready-made step does what you need, describe it. The agent writes the step, tries it on one of your files and saves it for your team.",
    status: "Beta",
    media: feature("steps", "Writing a new step"),
  },
  {
    group: "What it does",
    title: "Approvals, with comments pinned to the moment",
    text: "Add an approval step anywhere. The run pauses, the right people get an alert, and they comment on the exact moment and approve or ask for changes.",
    status: "Beta",
    media: feature("review", "Approving a clip in the review room"),
  },
  {
    group: "What it does",
    title: "Export to your editor",
    text: "Timelines for Premiere Pro and DaVinci Resolve with every cut adjustable, and CapCut clip packs, because CapCut can’t import a timeline. Final Cut Pro is coming.",
    status: "Beta",
    media: feature("editors", "Cuts opening in an editor"),
  },
  { group: "What it does", title: "Brand kits", text: "A brand kit for your team and one for each client: logo, colours, fonts and music, used by every step that needs them.", status: "Beta", media: feature("brand", "Setting your brand once") },
  { group: "What it does", title: "Caption style presets", text: "Caption styles to pick from, used on every clip.", status: "Included", media: image("/media/pricing/caption-presets.jpg", "The Captions page with its caption styles") },
  {
    group: "What it does",
    title: "Organized in your own storage",
    text: "Every upload and every output is filed in your bucket, with its length, picture size and the run that made it.",
    status: "Beta",
    media: feature("files", "Files in your storage"),
  },
  {
    group: "What it does",
    title: "Find any moment by what was said",
    text: "Every file is transcribed once, so you can search the words, jump to the moment, and tag, star and sort what you keep.",
    status: "Beta",
    media: feature("library", "Searching the library"),
  },
  {
    group: "What it does",
    title: "Plan what goes out on a calendar",
    text: "See what posts when and when your automations run. Set repeating slots, queue posts into them and drag anything to another day.",
    status: "Beta",
    media: feature("calendar", "The calendar"),
  },
  {
    group: "What it does",
    title: "Retries, then an alert",
    text: "If the editing engine is busy or offline, the step waits and tries again. If it still fails you get an alert saying what went wrong.",
    status: "Beta",
    media: feature("alerts", "An alert after a failed step"),
  },
  {
    group: "What it does",
    title: "Use it from the AI apps you already use",
    text: "takewon is an MCP server: connect Claude, ChatGPT, Cursor or n8n to see your uploads and runs, build automations as drafts and start runs.",
    status: "Beta",
    media: feature("mcp", "takewon used from an AI app"),
  },
  {
    group: "What it does",
    title: "The agent in your team chat",
    text: "Tag it in Slack, Discord, Microsoft Teams or Telegram and it answers there, with Approve and Send back on each alert.",
    status: "Beta",
    media: scene("chat"),
  },
  {
    group: "What it does",
    title: "Clients and a client portal",
    text: "Group work by client, track each project’s deliverables, and give clients one link to review and approve their own.",
    status: "Beta",
    media: scene("clients"),
  },
  { group: "What it does", title: "Big files and versions", text: "Upload files over 5 GB in parts, and compare two versions of a review clip side by side.", status: "Beta", media: scene("files") },
  { group: "What it does", title: "Guided tours", text: "New teammates get a short tour of each page the first time they open it.", status: "Beta", media: scene("tours") },
  {
    group: "What it does",
    title: "Posting to the networks",
    text: "takewon does not post to the networks itself yet. It plans posts on a calendar and can hand finished files to a tool that posts.",
    status: "Not built yet",
    media: feature("calendar", "The calendar"),
  },
  {
    group: "Getting it running",
    title: "Docs and AI install instructions",
    text: "Docs on takewon.com, plus AI install instructions for your own computer (Mac, Windows or Linux) or a cloud server you own.",
    status: "Included",
    media: image("/media/pricing/docs-install-with-ai.png", "The install-with-AI docs page and its prompt for your own computer"),
  },
  {
    group: "Getting it running",
    title: "Help setting up the free engine",
    text: "The editing engine under takewon is free and open source. Run your own copy on your own computer or a server you own and we help you set it up by email, beta testers included.",
    status: "Included",
    media: art("setup"),
  },
  {
    group: "Getting it running",
    title: "Setup help by email from Chowderr",
    text: "Help by email from Chowderr setting it up and making sure everything runs, on your computer or a server you own. His address is in your purchase email.",
    status: "Included",
    media: art("setup"),
  },
  {
    group: "Learning it",
    title: "A 4-week group cohort, recorded",
    text: "A 4-week group cohort with Chowderr to build out your version. Every session is recorded.",
    status: "Included",
    media: art("cohort"),
  },
  {
    group: "Learning it",
    title: "A course on takewon, inside and out",
    text: "Short lessons on every part of the app, from getting set up to the review room.",
    status: "Included",
    media: { kind: "video", src: "/watch/18-the-review-room.mp4", poster: "/media/pricing/course-lesson.jpg", label: "A lesson from the course: the review room" },
  },
  { group: "Learning it", title: "An FFmpeg course", text: "How the editing engine under every run works, so you can shape your own steps.", status: "Included", media: art("ffmpeg") },
  { group: "Learning it", title: "3 months of Otaku Membership", text: "Three months of Otaku Membership, included.", status: "Included", media: image("/media/pricing/membership.jpg", "The Otaku Solutions Membership page") },
  {
    group: "Guarantee",
    title: "It runs, or your money back",
    text: "If it does not run, you get your money back. You can also ask for a refund any time before the first cohort session.",
    status: "Included",
    media: art("guarantee"),
  },
];

/** What a Claude plan costs a year per person (claude.com/pricing, read 2026-11-28). */
export const AI_PLANS = [
  { id: "pro", name: "Claude Pro", perYear: 200, note: "$200 billed once a year" },
  { id: "max", name: "Claude Max", perYear: 1200, note: "from $100 a month" },
] as const;
export const AI_PLAN_SOURCE = "Claude Pro is $200 a year billed up front, Claude Max starts at $100 a month (claude.com/pricing). Each person editing needs their own plan. Tools sold on top of the plan are not counted.";
export const TAKEWON_CALC_NOTE = "One price for your whole team, whatever its size. Shown at the $1,500 price.";

export const PRICING_FAQ: { q: string; a: string }[] = [
  { q: "Is it out yet?", a: "Not yet. takewon is working and in testing now. Join the beta and you’ll be first to try it." },
  { q: "Where do beta testers run it?", a: "Beta testers use takewon at app.takewon.com. The engine behind it, the free NCA Toolkit, is best run on your own computer or a server you own, and we'll help you set it up; during the beta you can use ours. The one-time purchase is a licence key that turns on the paid features in your own copy." },
  {
    q: "If the editing engine is free, what am I paying for?",
    a: "The shell around it. The engine underneath is free and open source: it cuts, captions, transcribes and reframes video through an API, but it has no screens and nothing that runs on its own. We built the fine-tuned shell that makes it run your content. You never pay for the processing itself.",
  },
  { q: "What does “own it” mean?", a: "You pay once and get a licence key for your own copy. takewon is source-available: anyone can read the code and run its core for their own business. The key unlocks the paid features: team members, more than one team, approvals and client review. For now, updates are included. The price doesn’t change with the size of your team." },
  { q: "Can I read and change the code?", a: "Yes. takewon is source-available, not open source. Under the Sustainable Use License you can read every line, change it and run it for your own business, but you can’t resell it or host it for others. Paid features need a licence key or a hosted plan." },
  { q: "Where does it run?", a: "On your own computer, or on a server you own. Your Mac, Windows or Linux computer runs it through the desktop app. Automations run while that machine is on, so one that stays on runs them while you sleep." },
  { q: "How does setup help work?", a: "By email, until it runs. The address arrives in your purchase email." },
  { q: "What about the hosted version?", a: "It is what beta testers use today, at app.takewon.com: we run takewon for you. You will pay for what you process with credits, with starting credits included for now. Details are coming." },
  { q: "Can I finish a clip in my own editor?", a: "Yes. An Export for editors step makes timelines for Premiere Pro, DaVinci Resolve and Final Cut Pro with every cut adjustable, plus CapCut-ready clip packs, because CapCut can’t import a timeline. Caption files come with them." },
  { q: "Do I need n8n?", a: "No. Automations run inside the shell itself. If you already use n8n, it can still start an automation." },
];

/** Where takewon is going, in order. Only dates that are set appear; nothing has a guessed date or duration. */
export type RoadmapWhen = "Now" | "Next" | "Later";
export const ROADMAP_TITLE = "Where takewon is going";
export const ROADMAP: { id: string; when: RoadmapWhen; title: string; text: string; items: string[] }[] = [
  {
    id: "engine",
    when: "Now",
    title: "The free engine, with setup help",
    text: "The engine, the free NCA Toolkit, runs on your own computer or a server you own, and we help you set it up. During the beta you can use ours.",
    items: ["The NCA Toolkit, free and open source", "Setup help by email, beta testers included", "Our engine to use during the beta"],
  },
  {
    id: "hosted",
    when: "Now",
    title: "Hosted, at app.takewon.com",
    text: "takewon run for you at app.takewon.com. It is what beta testers use today. You will pay for what you process with credits, with starting credits included for now.",
    items: ["takewon in beta at app.takewon.com", "We run it for you", "Credits, with starting credits included for now"],
  },
  {
    id: "founding",
    when: "Now",
    title: "The one-time licence key",
    text: `${PURCHASE_LINE} ${LIST_PRICE_LABEL}, paid once.`,
    items: ["Updates included, for now", "The 4-week group cohort, starting [TAKEWON COHORT START]", "A course on takewon and an FFmpeg course"],
  },
  {
    id: "editions",
    when: "Next",
    title: "Editions",
    text: "A free core edition, a free registration key, and the one-time paid key that turns on the team features.",
    items: ["Free core", "Free registration key", "One-time paid key for team features"],
  },
  {
    id: "features",
    when: "Later",
    title: "Next features",
    text: "What the site and the product notes list as not built yet or coming.",
    items: ["Final Cut Pro export (coming)", "Posting to the networks (not built yet)"],
  },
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
