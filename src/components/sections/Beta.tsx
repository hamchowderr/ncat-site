import Link from "next/link";
import { Bug, Clapperboard, Compass, Gift, Mail, MessageCircle, PhoneCall, Play } from "lucide-react";
import { FeatureVideo } from "@/components/FeatureVideo";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import { Reveal } from "@/components/Reveal";
import { APP_URL, CONTACT_EMAIL, CONTACT_HREF } from "@/lib/contact";

const APP_HOST = APP_URL.replace("https://", "");

/** What a tester gets from the beta. */
export const GETS: { title: string; body: string }[] = [
  {
    title: "The full app, early",
    body: "Ready-made automations you switch on, the agent that sets up your own, your library with transcripts, captions, clips for each platform and hand-off to your editor.",
  },
  { title: "Free while it’s in beta", body: "No card and no trial clock. You use Takewon for nothing while we build it together." },
  { title: "A direct line to me", body: "Questions and problems come straight to me, and I answer every one myself." },
  { title: "A say in what’s built next", body: "What testers run into decides what I build next." },
];

/** What the beta asks of a tester in return. */
export const ASKS: { title: string; body: string }[] = [
  { title: "Use it on real content", body: "Your actual recordings, podcasts, streams or client work, not a test file. That’s where the real problems show up." },
  { title: "Tell me what breaks", body: "And what’s missing, confusing or slow. A quick email or a reply to one of mine is plenty." },
  { title: "Maybe a short call", body: "If you’re up for it, a short call so I can see how you work. Never required." },
];

/** What happens after someone applies, in order. */
export const AFTER: { title: string; body: string }[] = [
  { title: "I read your application", body: "Every one, myself. I invite a few people at a time so I can help each of them properly." },
  { title: "You get an invite email", body: "It comes from Takewon and has the link to create your account." },
  { title: "You create your account", body: `With the email you were invited on, at ${APP_HOST}. Only invited addresses can sign up during the beta.` },
  { title: "I check in after 3 days", body: "One email to ask how it’s going and what got in your way." },
];

/** What Takewon is for. These don't change between releases. */
export const GOALS: { title: string; body: string }[] = [
  {
    title: "Automations that run on their own",
    body: "Every new upload is handled the same way, on a server, with nobody watching. Ready-made automations come first; switch one on and it runs.",
  },
  {
    title: "AI sets it up, plain editing runs it",
    body: "Describe a job and the agent builds the automation, tests it on a real recording and turns it on. The automation itself runs on plain editing steps, so no AI is spent on every video.",
  },
  { title: "No fee for every video", body: "Cutting, captioning and reframing shouldn’t cost per minute or per credit. Processing on your own server has no meter." },
  { title: "Content organized and ready to clip", body: "One library of everything you’ve recorded, with transcripts and details, ready for the next clip or your editor." },
  {
    title: "Yours to own",
    body: "Open source under AGPL-3.0. Pay once and run it on a rented server or your own always-on machine, such as a Mac Mini.",
  },
  {
    title: "Works with what you already use",
    body: "n8n can start an automation if you use it, but you don’t need it. AI apps such as Claude, ChatGPT and Cursor connect through the MCP server.",
  },
];

/** Where things stand, from what testers can use today to what Takewon will never do. */
export const ROADMAP: { stage: string; note: string; items: string[] }[] = [
  {
    stage: "In the beta now",
    note: "What you can use the day you’re invited.",
    items: [
      "Ready-made automations, plus the agent that builds your own",
      "Your library, with a transcript for every upload",
      "Captions, including translated captions",
      "Clips made for each platform",
      "Export to Premiere Pro, DaVinci Resolve, Final Cut Pro and CapCut",
      "Recordings that come in from Zoom, Google Meet and Microsoft Teams",
      "Approvals before anything goes out",
      "AI apps connected through the MCP server",
    ],
  },
  {
    stage: "Next",
    note: "Prices are announced at launch.",
    items: [
      "A one-time purchase: your own version, with a 4-week group cohort to build it out",
      "A hosted version, so you don’t have to run a server",
      "Monthly plans beside the one-time purchase",
    ],
  },
  {
    stage: "Later",
    note: "After the editing, export and automation work.",
    items: ["The app in more languages", "Posting to social platforms, which comes last"],
  },
  {
    stage: "Not planned",
    note: "Takewon works on footage and audio you really recorded.",
    items: ["Text-to-video", "AI dubbing", "AI avatars"],
  },
];

export const BETA_FAQ: { q: string; a: React.ReactNode }[] = [
  { q: "What does the beta cost?", a: "Nothing. There’s no card to enter and no trial that runs out." },
  { q: "How long does the beta run?", a: "There’s no end date yet. It runs until Takewon is ready to launch." },
  {
    q: "What happens to my files?",
    a: "They stay in your account, and you can download them at any time. You can delete your account and everything in it yourself, from Settings.",
  },
  {
    q: "Who can apply?",
    a: "Anyone who makes video or audio content: creators, podcasters, streamers, agencies and in-house teams. I invite a few people at a time, so it can take a little while to hear back.",
  },
  {
    q: "Do I need my own server for the beta?",
    a: `No. Beta testers use Takewon at ${APP_HOST}, and it runs for you. Running it on your own server comes with the one-time purchase.`,
  },
  { q: "Is it open source?", a: "Yes, under AGPL-3.0. Owning your version means you can read the code and change it." },
  {
    q: "Can I just sign up?",
    a: (
      <>
        Not during the beta. Accounts can only be made by people I’ve invited, so apply <a href="#early">below</a> and watch for the invite email.
      </>
    ),
  },
];

const GET_ICONS = [Play, Gift, MessageCircle, Compass];
const ASK_ICONS = [Clapperboard, Bug, PhoneCall];

/** What testers use from day one, each shown by a real recording of the production app. Team names and files in them are demo data. */
export const SHOWCASE: { video: string; title: string; body: string; alt: string }[] = [
  {
    video: "templates",
    title: "Switch on a ready-made automation",
    body: "Clips, captions, transcripts or audio. Pick one, switch it on, and it runs on every new upload.",
    alt: "Screen recording: New automation, pick Clips for social, choose TikTok in the clips step and switch the automation on.",
  },
  {
    video: "runs",
    title: "Watch it run by itself",
    body: "A new upload starts the run, and each step lights up as it finishes, with nobody at the desk.",
    alt: "Screen recording: Space interviews.mp4 is uploaded, the Clips for social run starts by itself, cuts 3 clips, captions them and pauses for approval. Sped up while it works.",
  },
  {
    video: "steps",
    title: "Ask the agent for your own",
    body: "Describe what you need. The agent builds it, tries it on your file and adds it to an automation.",
    alt: "Screen recording: someone asks the agent for a step that draws a progress bar along the bottom of a video. The agent writes it, tries it on Crew interview, saves it for the team, then adds it to an automation.",
  },
  {
    video: "library",
    title: "Find any moment by what was said",
    body: "Every upload gets a transcript, so the library finds the exact second something was said.",
    alt: "Screen recording: the Library is searched for the word history, the result opens the video at the moment it was said, then it gets five stars and two tags.",
  },
  {
    video: "review",
    title: "Approve before anything goes out",
    body: "Clips wait for a yes from the right person, with comments pinned to the exact moment.",
    alt: "Screen recording: the Review list opens a review of three clips side by side, a captioned clip plays, a comment is pinned to the paused moment, and the clips are approved.",
  },
  {
    video: "editors",
    title: "Finish it in your editor",
    body: "Timelines for Premiere Pro, DaVinci Resolve and Final Cut Pro, plus CapCut-ready clips.",
    alt: "Screen recording: a finished run's Open in editor window with timelines for Premiere Pro, DaVinci Resolve and Final Cut Pro, and the finished clips for CapCut.",
  },
];

export function BetaHero() {
  return (
    <section className="beta-hero" aria-labelledby="beta-title">
      <div className="wrap beta-hero-in">
        <div className="beta-hero-text">
          <p className="beta-pill">
            <span className="beta-dot" aria-hidden="true" /> Closed beta · Invites going out now
          </p>
          <h1 id="beta-title">
            Help build <span className="about-wall">Takewon</span>.
          </h1>
          <p className="beta-motto">Your content, social media ready.</p>
          <p className="beta-lede">
            Takewon is free while it’s in beta. I’m inviting testers a few at a time to run it on real content and shape what comes next.
          </p>
          <div className="beta-hero-cta">
            <a className="btn primary lg" href="#early">
              Apply for the beta
            </a>
            <a className="btn ghost lg" href="#roadmap">
              See the roadmap
            </a>
          </div>
          <ul className="beta-facts" aria-label="The beta at a glance">
            <li>
              <b>Free</b> while it’s in beta
            </li>
            <li>
              <b>No card</b> and no trial clock
            </li>
            <li>
              <b>Every application</b> read by hand
            </li>
          </ul>
        </div>
        <div className="beta-hero-stage">
          <FeatureVideo dir="" name="agent-builds" label="Screen recording: someone describes a job to the agent, and it builds the automation from plain editing steps." />
          <p className="beta-stage-cap">Describe a job once. The agent builds the automation, and plain editing runs it on every upload.</p>
        </div>
      </div>
    </section>
  );
}

export function BetaNow() {
  return (
    <section className="beta-sec beta-now" id="now" aria-labelledby="now-title">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="beta-eyebrow">In the beta now</p>
          <h2 id="now-title">What you’ll be testing</h2>
          <p>The real app, recorded as it runs. This is what you get the day your invite arrives.</p>
        </Reveal>
        <ul className="beta-show">
          {SHOWCASE.map((c) => (
            <li key={c.video}>
              <FeatureVideo name={c.video} label={c.alt} small />
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BetaDeal() {
  return (
    <section className="beta-sec" id="deal" aria-labelledby="deal-title">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="beta-eyebrow">The deal</p>
          <h2 id="deal-title">What the beta is</h2>
          <p>A small group using Takewon early, for free, in exchange for honest feedback.</p>
        </Reveal>
        <div className="beta-deal">
          <div className="beta-gets">
            <h3 className="beta-sub">What you get</h3>
            <ul aria-label="What you get">
              {GETS.map((g, i) => {
                const Icon = GET_ICONS[i]!;
                return (
                  <li key={g.title}>
                    <span className="beta-ico" aria-hidden="true">
                      <Icon size={20} strokeWidth={2.2} />
                    </span>
                    <div>
                      <h4>{g.title}</h4>
                      <p>{g.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="beta-asks">
            <h3 className="beta-sub">What I ask</h3>
            <ul aria-label="What I ask">
              {ASKS.map((g, i) => {
                const Icon = ASK_ICONS[i]!;
                return (
                  <li key={g.title}>
                    <span className="beta-ico ink" aria-hidden="true">
                      <Icon size={20} strokeWidth={2.2} />
                    </span>
                    <div>
                      <h4>{g.title}</h4>
                      <p>{g.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BetaAfter() {
  return (
    <section className="beta-band" id="after" aria-labelledby="after-title">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="beta-eyebrow">After you apply</p>
          <h2 id="after-title">From application to your first run</h2>
        </Reveal>
        <ol className="beta-after">
          {AFTER.map((s, i) => (
            <li key={s.title}>
              <span className="beta-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function BetaRoadmap() {
  return (
    <section className="beta-sec" id="roadmap" aria-labelledby="roadmap-title">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="beta-eyebrow">Plans and goals</p>
          <h2 id="roadmap-title">Where Takewon is going</h2>
          <p>The goals stay the same. The roadmap moves with what testers tell me.</p>
        </Reveal>
        <ol className="beta-goals" aria-label="Goals">
          {GOALS.map((g, i) => (
            <li key={g.title}>
              <span className="beta-goal-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{g.title}</h3>
              <p>{g.body}</p>
            </li>
          ))}
        </ol>
        <h3 className="beta-sub center">The roadmap</h3>
        <ol className="beta-road">
          {ROADMAP.map((r, i) => (
            <li key={r.stage} className={`stage-${i}`}>
              <span className="beta-road-dot" aria-hidden="true" />
              <h4>
                <span className="beta-tag">{r.stage}</span>
              </h4>
              <p className="beta-road-note">{r.note}</p>
              <ul>
                {r.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="beta-more">
          Plans and what’s included are on the <Link href="/pricing">pricing page</Link>.
        </p>
      </div>
    </section>
  );
}

export function BetaFaq() {
  return (
    <section className="faq" id="beta-faq" aria-labelledby="beta-faq-title">
      <div className="wrap faq-in">
        <Reveal className="sec-head">
          <h2 id="beta-faq-title">Beta questions</h2>
          <p>
            Anything else, email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>.
          </p>
        </Reveal>
        <div className="faq-list">
          {BETA_FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The beta form itself, right on the page. Every "Join the beta" link (#early) lands here. */
export function BetaApply() {
  return (
    <section className="early beta-apply" id="early" aria-labelledby="apply-title">
      <div className="wrap">
        <div className="beta-apply-in">
          <div className="beta-apply-text">
            <p className="beta-eyebrow">Apply</p>
            <h2 id="apply-title">Apply for the beta</h2>
            <p className="early-lede">Three short steps, about two minutes. I reply to everyone myself.</p>
            <ol className="beta-apply-steps">
              {AFTER.map((s) => (
                <li key={s.title}>{s.title}</li>
              ))}
            </ol>
            <div className="socials">
              <p>Questions first? Send an email.</p>
              <a href={CONTACT_HREF}>
                <Mail size={18} aria-hidden="true" /> {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <EarlyAccessForm />
        </div>
      </div>
    </section>
  );
}
