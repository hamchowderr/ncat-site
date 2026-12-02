import type { ReactNode } from "react";
import { BookOpen, Info, LayoutGrid, LifeBuoy, MessagesSquare, Mic, Monitor, Route, Ticket } from "lucide-react";
import { siDiscord } from "simple-icons";
import { BrandIcon } from "@/components/brand/Logo";
import { MovingIcon } from "@/components/MovingIcon";
import { CASES } from "@/components/sections/UseCases";
import { DISCORD_URL, TALKS } from "@/lib/contact";

export type MenuItem = { label: string; line: string; href: string; icon: ReactNode };
export type MenuGroup = { label: string; items: MenuItem[]; all?: { label: string; href: string } };

/** One short line per group, shown under its name in the Use cases menu. */
const CASE_LINES: Record<string, string> = {
  creators: "Clips for every feed from each recording",
  agencies: "Clips in each client’s brand, with their yes first",
  podcasts: "Audio, clips and a transcript from every episode",
  music: "Cover art videos, shorts and lyric videos",
  coaches: "Replays with chapters, notes and clips",
  webinars: "Chapters, show notes and speaker clips",
  "local-ai": "Describe an edit once, run it on every recording",
};

/**
 * The header menu, laid out like n8n's (checked 2026-12-02): groups open a panel of cards, each card
 * a name and one line. Pricing stays a plain link.
 */
export const MENU: MenuGroup[] = [
  {
    label: "Product",
    items: [
      { label: "Features", line: "Every editing step in one place", href: "/#features", icon: <LayoutGrid size={20} /> },
      { label: "How it works", line: "From a recording to clips for every feed", href: "/#how-it-works", icon: <Route size={20} /> },
      { label: "Use from AI apps", line: "Run takewon from the AI chat app you use", href: "/docs/ai-apps", icon: <MessagesSquare size={20} /> },
      { label: "Install on your computer", line: "Run it on your own computer, or a server you own", href: "/docs/install", icon: <Monitor size={20} /> },
      { label: "Beta", line: "What’s in the beta and how to join", href: "/beta", icon: <Ticket size={20} /> },
    ],
  },
  {
    label: "Use cases",
    items: CASES.map((c) => ({
      label: c.tab,
      line: CASE_LINES[c.id] ?? "",
      href: `/#use-cases-${c.id}`,
      icon: <MovingIcon icon={c.icon} size={20} trigger=".mm-card" />,
    })),
  },
  {
    label: "Resources",
    items: [
      { label: "Docs", line: "Install, update and connect takewon", href: "/docs", icon: <BookOpen size={20} /> },
      { label: "Discord", line: "Talk with other people using takewon", href: DISCORD_URL, icon: <BrandIcon icon={siDiscord} /> },
      { label: "Support", line: "Help with your account or a run", href: "/support", icon: <LifeBuoy size={20} /> },
      { label: "Claude Code Creators Summit Talk", line: "The talk at Tech Week LA", href: TALKS.summit, icon: <Mic size={20} /> },
      { label: "The KINN Talk", line: "The talk at The KINN", href: TALKS.kinn, icon: <Mic size={20} /> },
      { label: "About", line: "Why takewon exists and who makes it", href: "/about", icon: <Info size={20} /> },
    ],
  },
];

export const MENU_LINKS = [{ label: "Pricing", href: "/pricing" }];
