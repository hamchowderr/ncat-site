/**
 * The Academy: the explainer videos in public/watch, grouped into short courses.
 * Each lesson's line is drawn from that video's own narration.
 */

export type Lesson = { slug: string; title: string; seconds: number; line: string };
export type Course = { id: string; code: string; title: string; line: string; lessons: Lesson[] };

const L = (slug: string, title: string, seconds: number, line: string): Lesson => ({ slug, title, seconds, line });

export const COURSES: Course[] = [
  {
    id: "getting-started",
    code: "101",
    title: "Getting Started",
    line: "Set up your team, bring videos in and find your way around.",
    lessons: [
      L("25-home", "Home", 52, "Where each day starts: how many automations are on, how this week's runs went, and what waits on you."),
      L("01-getting-set-up", "Getting Set Up", 96, "Create your account and name your team. Most of the setup is one click."),
      L("02-start-from-a-template", "Start From A Template", 66, "Ready-made automations are the quickest way to start. Search for what you make, or pick a group."),
      L("14-your-files", "Your Files", 76, "Upload your own videos, or paste a link from TikTok, YouTube and most other video sites."),
      L("27-meeting-imports", "Meeting Imports", 71, "Connect Zoom, Google Meet, Microsoft Teams or Dropbox, and new recordings come in by themselves."),
      L("19-your-library", "Your Library", 74, "Everything your team has: your uploads and every file your automations made, each with a short ID."),
    ],
  },
  {
    id: "automations",
    code: "102",
    title: "Build Automations",
    line: "Build an automation from an empty canvas and keep it running safely.",
    lessons: [
      L("03-build-your-own-automation", "Build Your Own Automation", 84, "Start from an empty canvas. Every automation starts with a trigger: an upload, a watched folder, a schedule or another automation."),
      L("04-other-ways-to-start", "Other Ways To Start", 74, "Start a run from another app through its own address, or on a schedule."),
      L("05-how-steps-connect-themselves", "How Steps Connect Themselves", 84, "Steps work out which file to use by themselves. Click one to see what was handled for you."),
      L("06-test-a-step", "Test A Step", 67, "Try any step by itself on a file, before you switch the automation on."),
      L("09-logic-steps", "Logic Steps", 78, "If, Wait and Run an automation steer a run instead of changing a file."),
      L("22-chains", "Chains", 58, "Automations can start each other, with a backup that runs if one fails."),
      L("08-drafts-publishing-and-undo", "Drafts, Publishing And Undo", 73, "Change a live automation as a draft. The live version keeps running until you publish."),
      L("16-share-an-automation", "Share An Automation", 46, "Save any automation as a file to keep, hand to a client or move to another team."),
    ],
  },
  {
    id: "your-look",
    code: "103",
    title: "Your Look",
    line: "Set your brand once, add B-roll and motion, and finish in your own editor.",
    lessons: [
      L("07-set-your-brand-once", "Set Your Brand Once", 71, "Steps that add a logo, text or music use your brand, set once for the whole team."),
      L("23-b-roll-and-motion", "B-Roll And Motion", 96, "Lay cutaways over what you say, from your own library first, with no AI used."),
      L("15-open-in-your-editor", "Open In Your Editor", 66, "Send clips to Premiere Pro, DaVinci Resolve, Final Cut Pro or CapCut to finish them there."),
    ],
  },
  {
    id: "when-something-fails",
    code: "104",
    title: "When Something Fails",
    line: "What happens when a step fails, and how to plan for it.",
    lessons: [
      L("12-when-something-fails", "When Something Fails", 76, "A step that fails tries again by itself. You choose how many more tries."),
      L("13-a-backup-plan-when-a-step-fails", "A Backup Plan When A Step Fails", 62, "Give a step something to try instead when it can't work on a file."),
      L("26-jobs", "Jobs", 52, "Every step that has run, newest first, with how long it took and what it made."),
    ],
  },
  {
    id: "the-agent",
    code: "201",
    title: "The Agent",
    line: "Ask for automations in your own words, and hear back where you already work.",
    lessons: [
      L("17-the-agent", "The Agent", 84, "Say what should run by itself. The agent finds the steps it needs and asks before it makes anything."),
      L("24-your-inbox", "Your Inbox", 74, "Failed runs, approvals waiting for you, and what your team and clients say, in one place."),
      L("28-chat-alerts", "Chat Alerts", 66, "Get told in Slack, Discord, Microsoft Teams or Telegram when something needs you."),
    ],
  },
  {
    id: "teams-and-clients",
    code: "202",
    title: "Teams And Clients",
    line: "Bring your team in, review together and plan for each client.",
    lessons: [
      L("10-your-team", "Your Team", 67, "Invite people by email and pick a role for each."),
      L("11-approvals", "Approvals", 80, "An Approval step stops a run until someone on your team says yes."),
      L("18-the-review-room", "The Review Room", 86, "Comment on the exact moment of a clip. The run waits until your team decides."),
      L("21-clients-and-projects", "Clients And Projects", 78, "Each client gets its own page, projects and brand. Its automations use the client's logo and colour."),
      L("20-your-calendar", "Your Calendar", 76, "Plan what goes out and when, starting with the times you post every week."),
    ],
  },
];

export function courseById(id: string) {
  return COURSES.find((c) => c.id === id);
}

export function lengthOf(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function courseMinutes(c: Course) {
  return Math.round(c.lessons.reduce((n, l) => n + l.seconds, 0) / 60);
}

const KEY = "takewon-academy-done";

/** Finished lessons, kept in this browser only. Never throws: storage can be blocked. */
export function readDone(): Set<string> {
  try {
    const raw = window.localStorage.getItem(KEY);
    const list: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(list) ? list.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export function writeDone(done: Set<string>) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...done]));
    window.dispatchEvent(new Event("academy-progress"));
  } catch {
    // storage blocked: progress lasts for this visit only
  }
}
