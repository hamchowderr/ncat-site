import { CONTACT_HREF, CODE_URL } from "@/lib/contact";
import { SERVER_LINE } from "@/lib/pricing";

/**
 * The editions on /pricing and what each includes. Plain data, shared by the server-rendered cards and
 * the Cloud / Self-hosted table. Editions follow the takewon repo's packages/license.
 */

/** The paid self-hosted edition's name. The licence key is only how it is delivered. */
export const PAID_NAME = "Business";

export const TOP_LEDE =
  `takewon is source-available under the Sustainable Use License: use it free for your own business. Team features need a hosted plan or ${PAID_NAME}.`;

export type Edition = {
  id: "community" | "hosted" | "business";
  name: string;
  /** Shown as a chip beside the name; empty when the price already says it. */
  status: string;
  price: string;
  priceNote: string;
  desc: string;
  cta: { label: string; href: string; kind: "primary" | "ghost"; github?: boolean };
  /** The line above the ticks, e.g. "Everything in Community, plus". */
  lead: string;
  items: string[];
};

export const EDITIONS: Edition[] = [
  {
    id: "community",
    name: "Community",
    status: "",
    price: "Free",
    priceNote: "Sustainable Use License",
    desc: `The source-available core, for one person per team. ${SERVER_LINE}`,
    cta: { label: "Get the code on GitHub", href: CODE_URL, kind: "ghost", github: true },
    lead: "What you get",
    items: [
      "Every editing step: cuts, captions, reframes and clips",
      "The canvas and the agent that sets up your automations",
      "Ready-made automations to start from",
      "Runs on every new recording, or on a schedule",
      "Unlimited runs, no meter",
      "Webhooks and the MCP server",
      "The desktop app for Mac, Windows and Linux",
      "Any number of people, each in a team of their own",
    ],
  },
  {
    id: "hosted",
    name: "Hosted",
    status: "Beta",
    price: "Credits",
    priceNote: "Details coming",
    desc: "We run takewon for you. It’s what beta testers use today.",
    cta: { label: "Tell me you’re interested", href: "#early", kind: "ghost" },
    lead: "Everything in Community, plus",
    items: [
      "Team members and more than one team",
      "Approvals and client review",
      "We set it up and keep it running",
      "Updates arrive on their own",
      "Starting credits included, for now",
      "Pay for what you process",
      "The desktop app for Mac, Windows and Linux",
    ],
  },
  {
    id: "business",
    name: PAID_NAME,
    status: "Beta",
    price: "Contact us",
    priceNote: "One-time licence, for your whole team",
    desc: "The paid features, turned on in your own copy. One price however big your team is.",
    cta: { label: "Contact us", href: CONTACT_HREF, kind: "primary" },
    lead: "Everything in Community, plus",
    items: [
      "Team members in one team",
      "More than one team, one for each client",
      "Approvals before anything goes out",
      "Client review",
      "A written licence for client work",
      "Updates included, for now",
      "Setup help by email from Chowderr",
      "A 4-week group cohort with Chowderr",
    ],
  },
];

/**
 * What each edition includes, in the order Community, Hosted, Business. A string is shown as written.
 * "Free key, coming" marks the features the app's licence package gives a registered Community copy.
 */
export type Cell = boolean | string;
/**
 * Grouped like n8n's "What's included?" table, with only what takewon has today. The paid rows are the
 * features the app's licence package gates (sharing, team_projects, approvals, client_review).
 */
export const EDITION_TABLE: { group: string; rows: [string, Cell, Cell, Cell][] }[] = [
  {
    group: "Core features",
    rows: [
      ["Every editing step", true, true, true],
      ["The canvas and ready-made automations", true, true, true],
      ["Version history with what changed", true, true, true],
      ["Folders for automations", "Free key, coming", true, true],
      ["The desktop app for Mac, Windows and Linux", true, true, true],
    ],
  },
  {
    group: "Agents",
    rows: [
      ["The agent that sets up your automations", true, true, true],
      ["Best moments, chapters and virality scores", true, true, true],
      ["Use it from AI apps through the MCP server", true, true, true],
    ],
  },
  {
    group: "Developer tools",
    rows: [
      ["Runs on every new recording or on a schedule", true, true, true],
      ["Webhooks in and out", true, true, true],
      ["Your own steps", true, true, true],
      ["Read and change the code", true, false, true],
    ],
  },
  {
    group: "Runs and limits",
    rows: [
      ["Runs", "Unlimited", "Credits", "Unlimited"],
      ["Automatic retries", true, true, true],
    ],
  },
  {
    group: "Security",
    rows: [
      ["Two-factor sign-in", true, true, true],
      ["AI spend limits", true, true, true],
    ],
  },
  {
    group: "Debugging",
    rows: [
      ["A step log for every run", true, true, true],
      ["Alerts when a run fails", true, true, true],
      ["Test a step on its own", true, true, true],
      ["Search run history", "Free key, coming", true, true],
    ],
  },
  {
    group: "Collaboration",
    rows: [
      ["People who can sign in", "Any number", "Any number", "Any number"],
      ["Members in a team", "Just you", "Any number", "Any number"],
      ["More than one team", false, true, true],
      ["Approvals", false, true, true],
      ["Client review", false, true, true],
    ],
  },
  {
    group: "Where it runs",
    rows: [
      ["We run it for you", false, true, false],
      ["Your own computer, or a server you own", true, false, true],
    ],
  },
  {
    group: "Support",
    rows: [
      ["The takewon Discord", true, true, true],
      ["Email support", true, true, true],
      ["4-week group cohort with Chowderr", false, false, true],
    ],
  },
  {
    group: "Licence",
    rows: [
      ["Licence", "Sustainable Use License", "Our terms", "Sustainable Use License, plus a paid licence"],
      ["How you pay", "Free", "Credits", "One-time licence"],
    ],
  },
];
