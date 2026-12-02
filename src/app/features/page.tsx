import type { Metadata } from "next";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { FeaturePart, type PartItem } from "@/components/product/FeaturePart";
import { AROUND_TILES, ALSO } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FEATURE_ROWS } from "@/components/sections/Features";

const PATH = "/features";
const LEDE =
  "Ready-made automations cut, resize, caption and join your recordings the same way every time, with no AI spent on each video. You can watch every step, and nothing goes out until someone approves it.";

const RECORDINGS = new Map([...FEATURE_ROWS, ...AROUND_TILES].map((r) => [r.video, { video: r.video, title: r.title, body: r.body, alt: r.alt }]));
const pick = (...videos: string[]): PartItem[] => videos.map((v) => RECORDINGS.get(v)!);

/** The three parts of the page, like n8n's Build, Run and Govern, each a list of recordings. */
const PARTS = [
  {
    id: "build",
    label: "Build",
    title: "Build an automation once",
    lede: "Start from a ready-made one, or describe what you need and the agent builds it.",
    items: pick("templates", "moments", "follow", "brand", "steps", "library"),
    tone: "#efecff",
  },
  {
    id: "run",
    label: "Run",
    title: "It runs while you work",
    lede: "Every new recording starts the automations set for it, and you can see what each step did.",
    items: pick("runs", "zoom", "schedule", "alerts"),
    tone: "#e5f5ee",
  },
  {
    id: "deliver",
    label: "Deliver",
    title: "Approve it, then send it out",
    lede: "Clips wait for a yes, are filed in your storage, and go onto your calendar or into your editor.",
    items: pick("review", "editors", "files", "calendar"),
    tone: "#fdeee6",
  },
];

/** Yours to keep: the facts n8n puts under Govern, said for takewon. */
const OWN = [
  ["Runs where you choose", "On your own computer, or on a server you own. The machine running it must be on for automations to run."],
  ["Your own storage", "Every upload and every finished file is filed in your bucket: Cloudflare R2, AWS S3, DigitalOcean Spaces, Backblaze B2 or MinIO."],
  ["Source-available", "Anyone can read the code, and an owned copy can be changed and run for your own business."],
  ["Your own model key", "The agent runs on your Anthropic key, and plain editing steps use no AI at all."],
  ["Team members and teams", "With the licence key, invite as many people as you like and run more than one team."],
  ["Approvals with a time limit", "Ask named teammates to approve a step, and decide what happens if nobody answers in time."],
  ["Client review", "Give a client one link to review and approve their own clips."],
  ["Started from anywhere", "An upload, a watched folder, a schedule, a webhook, or n8n can start an automation."],
];

export const metadata: Metadata = productMetadata("Features", LEDE, PATH);

export default function FeaturesPage() {
  return (
    <>
      <ProductHero href={PATH} title="Build it once. Every recording runs by itself." lede={LEDE} />
      {PARTS.map((p) => (
        <FeaturePart key={p.id} {...p} />
      ))}

      <section data-clip="Own" className="fp-own" aria-labelledby="own-title">
        <div className="wrap">
          <p className="fp-label">Own</p>
          <h2 id="own-title">Yours to run and keep</h2>
          <ul className="fp-cards">
            {OWN.map(([t, b]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Also" className="fp-own" aria-labelledby="also-title">
        <div className="wrap">
          <h2 id="also-title">Also in takewon</h2>
          <ul className="fp-cards fp-cards-4">
            {ALSO.map((a) => (
              <li key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
