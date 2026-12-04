import { CODE_URL, CONTACT_EMAIL, CONTACT_HREF, TALKS } from "@/lib/contact";
import { Reveal } from "@/components/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
export const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: "Is it out yet?", a: "Yes, as a closed beta. Apply on the beta page and you’ll get an invite as places open." },
  {
    q: "If the editing engine is free, what am I paying for?",
    a: "The shell around it. The engine underneath is free and open source: it cuts, captions, transcribes and reframes video through an API, but it has no screens and nothing that runs on its own. We built the fine-tuned shell that makes it run your content: ready-made automations, an agent that sets up new ones, recordings that come in from Zoom, Google Meet and Microsoft Teams, a library of everything you’ve recorded, approvals, your brand on every clip and hand-off to your editor. You never pay for the processing itself.",
  },
  {
    q: "Can I build my own content factory on it?",
    a: "Yes, that’s what it’s for. The automations are the factory: recordings come in from Zoom, Google Meet, Microsoft Teams, Dropbox, a watched folder or your computer, go through your steps, brand, effects and edit style, wait for a yes and land filed in your own storage, with no AI used per video. The agent is your own agent harness: each team has its own agent with its own instructions, skills and history, in the app, in Slack, Discord, Microsoft Teams or Telegram, and in any MCP client. With an owned copy you can read and change the code to build on both.",
  },
  {
    q: "Can’t I just edit with an AI agent and FFmpeg?",
    a: "You can, and it works while you sit with it. Every session uses your plan’s limits or API credits, starts from scratch, and stops when you close the laptop. Here you describe the edit once, the agent sets it up and tests it, and plain editing runs it on every new recording with nobody there and no AI used per video. You can still drive it from your own agent through the MCP server, which works with many MCP clients.",
  },
  {
    q: "How is this different from Opus Clip and other clipping apps?",
    a: "Those apps sell AI editing one video at a time and charge per minute or credit for it. Most of that work is plain editing that doesn’t need AI. Here you set the job up once on a canvas you can read, your content stays organized in your own storage, and every new upload is handled the same way with no fee per video. Anything left over goes to your editing app or your editor. And you can read every line of its code.",
  },
  {
    q: "What do I pay for?",
    a: "A one-time licence key that turns on the paid features in your own copy. takewon is source-available: anyone can read the code and run its core for their own business. The paid features are team members, more than one team, approvals and client review. For now, updates are included. The price doesn’t change with the size of your team.",
  },
  {
    q: "Can I read and change the code?",
    a: (
      <>
        Yes. The code is on <a href={CODE_URL}>GitHub</a>. You can change it and run it for your own business, but not resell it or host it for
        others. See <a href="/licence">Licence</a>.
      </>
    ),
  },
  {
    q: "Where does the AI come in?",
    a: "In setting things up. You describe the job, and the agent builds the automation from plain editing steps, tests it on a real recording and turns it on when you say so. It can change an automation later the same way. The automation itself runs without AI, so there is no AI fee on every video.",
  },
  {
    q: "Where does takewon run?",
    a: (
      <>
        On your own computer, or on a server you own. Your Mac, Windows or Linux computer runs it through the desktop app. Automations run while that
        computer is on and awake, and the app keeps it from sleeping; a laptop with its lid closed still sleeps. If you want it running with your
        computer off, it also runs on a cloud server you own, and the AI install instructions cover both.{" "}
        <a href={`${TALKS.summit}#start`}>My Claude Code talk</a> walks you through setting up a server with Claude. If you’d rather not run it
        yourself, a hosted option is planned. For now, the plan is that it comes with starting credits.
      </>
    ),
  },
  {
    q: "Can I finish a clip in my own editor?",
    a: "Yes. An Export for editors step makes timelines for Premiere Pro, DaVinci Resolve and Final Cut Pro with every cut adjustable, plus CapCut-ready clip packs, because CapCut can’t import a timeline. Caption files come with them.",
  },
  { q: "Does it make AI avatars, dubbing or text-to-video?", a: "No, and it is not planned. It works on real footage and audio you recorded." },
  { q: "Do I need n8n?", a: "No. Automations run inside the shell itself. If you already use n8n, it can still start an automation." },
];

/**
 * The question list, from Launch UI's FAQ block (MIT): a shadcn Accordion, one answer open at a
 * time, the first one open to start.
 */
export function FaqList({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <Accordion type="single" collapsible defaultValue={items[0]?.q} className="w-full border-t border-border">
      {items.map((f) => (
        <AccordionItem key={f.q} value={f.q} className="border-border">
          <AccordionTrigger className="cursor-pointer items-center gap-6 px-1 py-6 font-display text-[clamp(17px,1.6vw,20px)] font-semibold tracking-[-0.01em] hover:text-primary hover:no-underline [&>svg]:size-5">
            {f.q}
          </AccordionTrigger>
          {/* forceMount: a closed answer stays in the page, hidden, so search engines read every answer */}
          <AccordionContent forceMount className="px-1 [[data-state=closed]>&]:hidden pb-7 text-base leading-[1.65] text-[var(--soft)] sm:pr-16 [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-[3px]">
            <p>{f.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** The questions; a page can pass its own few with `items`. */
export function Faq({ items = FAQ }: { items?: typeof FAQ } = {}) {
  return (
    <section data-clip="FAQ" className="faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-in">
        <Reveal className="sec-head">
          <h2 id="faq-title">Got questions?</h2>
          <p>
            Anything else, email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>.
          </p>
        </Reveal>
        <FaqList items={items} />
      </div>
    </section>
  );
}
