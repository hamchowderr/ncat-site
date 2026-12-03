import type { Metadata } from "next";
import { Briefcase, Check, Clock, Code, Compass, Files, HardDrive, KeyRound, MessagesSquare, Plus, Server, Timer, Undo2, UserRound, Users } from "lucide-react";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { FeaturePart, type PartItem } from "@/components/product/FeaturePart";
import { AROUND_TILES, ALSO } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FeatureItems, type FeatureItem } from "@/components/sections/FeatureItems";
import { FEATURE_ROWS } from "@/components/sections/Features";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import { siAnthropic, siApple, siBackblaze, siCloudflare, siDigitalocean, siGithub, siGoogle, siHetzner, siHostinger, siMinio, siOpenrouter } from "simple-icons";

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

const icon = "size-5 stroke-[1.5]";

/** A row of named logos under an item, each in the company's own published mark. */
function LogoRow({ marks }: { marks: { name: string; mark: React.ReactNode }[] }) {
  return (
    <span className="mt-2 flex flex-wrap items-center gap-4">
      {marks.map((m) => (
        <span key={m.name} role="img" aria-label={m.name} title={m.name} className="flex size-6 items-center justify-center [&_svg]:size-6 [&_img]:h-6 [&_img]:w-auto">
          {m.mark}
        </span>
      ))}
    </span>
  );
}

/** Small chips showing what a reviewer sees: approve, send back, and the time limit. */
function ApprovalChips() {
  const chip = "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-medium text-[var(--ink)]";
  return (
    <span className="mt-2 flex flex-wrap items-center gap-2">
      <span className={chip}><Check className="size-4 text-[var(--accent)]" aria-hidden="true" />Approve</span>
      <span className={chip}><Undo2 className="size-4 text-[var(--accent)]" aria-hidden="true" />Send Back</span>
      <span className={chip}><Clock className="size-4 text-[var(--accent)]" aria-hidden="true" />Time Limit</span>
    </span>
  );
}

/** A small group of people: as many members, in as many teams, as you like. */
function TeamFaces() {
  return (
    <span className="mt-2 flex items-center" aria-hidden="true">
      {["#efecff", "#e5f5ee", "#fdeee6", "#ffffff"].map((bg, i) => (
        <span key={bg} className="-ml-2 flex size-8 items-center justify-center rounded-full ring-2 ring-[#edf2fb] first:ml-0" style={{ background: bg }}>
          {i < 3 ? <UserRound className="size-4 text-[var(--accent-ink)]" /> : <Plus className="size-4 text-[var(--accent-ink)]" />}
        </span>
      ))}
    </span>
  );
}

/** Yours to keep: the facts n8n puts under Govern, said for takewon. */
const OWN: FeatureItem[] = [
  {
    icon: <Server className={icon} />,
    title: "Runs where you choose",
    body: "On your own computer, or on a server you own. The machine running it must be on for automations to run.",
    extra: <LogoRow marks={[{ name: "Mac", mark: <BrandIcon icon={siApple} mono /> }, { name: "Windows", mark: <FileLogo name="windows" /> }, { name: "Hostinger", mark: <BrandIcon icon={siHostinger} /> }, { name: "Hetzner", mark: <BrandIcon icon={siHetzner} /> }]} />,
  },
  {
    icon: <HardDrive className={icon} />,
    title: "Your own storage",
    body: "Every upload and every finished file is filed in your bucket: Cloudflare R2, AWS S3, DigitalOcean Spaces, Backblaze B2 or MinIO.",
    extra: <LogoRow marks={[{ name: "Cloudflare R2", mark: <BrandIcon icon={siCloudflare} /> }, { name: "AWS S3", mark: <FileLogo name="aws" /> }, { name: "DigitalOcean Spaces", mark: <BrandIcon icon={siDigitalocean} /> }, { name: "Backblaze B2", mark: <BrandIcon icon={siBackblaze} /> }, { name: "MinIO", mark: <BrandIcon icon={siMinio} /> }]} />,
  },
  {
    icon: <Code className={icon} />,
    title: "Source-available",
    body: "Anyone can read the code, and an owned copy can be changed and run for your own business.",
    extra: <LogoRow marks={[{ name: "GitHub", mark: <BrandIcon icon={siGithub} mono /> }]} />,
  },
  {
    icon: <KeyRound className={icon} />,
    title: "Your own AI model",
    body: "Use a key from Anthropic, OpenAI or Google, or one gateway key such as OpenRouter. On a copy you run yourself, you can sign in with your ChatGPT plan instead. Plain editing steps use no AI at all.",
    extra: <LogoRow marks={[{ name: "Anthropic", mark: <BrandIcon icon={siAnthropic} /> }, { name: "ChatGPT", mark: <FileLogo name="chatgpt" /> }, { name: "Google", mark: <BrandIcon icon={siGoogle} /> }, { name: "OpenRouter", mark: <BrandIcon icon={siOpenrouter} /> }]} />,
  },
  { icon: <Users className={icon} />, title: "Team members and teams", body: "With the licence key, invite as many people as you like and run more than one team.", extra: <TeamFaces /> },
  { icon: <Timer className={icon} />, title: "Approvals with a time limit", body: "Ask named teammates to approve a step, and decide what happens if nobody answers in time.", extra: <ApprovalChips /> },
];

const ALSO_ICONS: Record<string, React.ReactNode> = {
  chat: <MessagesSquare className={icon} />,
  clients: <Briefcase className={icon} />,
  files: <Files className={icon} />,
  tours: <Compass className={icon} />,
};

const ALSO_ITEMS: FeatureItem[] = ALSO.map((a) => ({
  title: a.title,
  body: a.body,
  icon: ALSO_ICONS[a.scene],
  extra: a.logos && (
    <span className="mt-1 flex items-center gap-3">
      {a.logos.map((l) => (
        <span key={l.name} role="img" aria-label={l.name} title={l.name} className="block size-5 [&_svg]:size-5">
          {l.mark}
        </span>
      ))}
    </span>
  ),
}));

export const metadata: Metadata = productMetadata("Features", LEDE, PATH);

export default function FeaturesPage() {
  return (
    <>
      <ProductHero href={PATH} title="Build it once. Every recording runs by itself." lede={LEDE} />
      {PARTS.map((p) => (
        <FeaturePart key={p.id} {...p} />
      ))}

      <FeatureItems id="own" clip="Own" label="Own" title="Yours to run and keep" items={OWN} tone="#edf2fb" cols={3} />
      <FeatureItems id="also" clip="Also" title="Also in takewon" items={ALSO_ITEMS} />

      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
