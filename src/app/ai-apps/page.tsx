import type { Metadata } from "next";
import Link from "next/link";
import { siClaude, siCursor } from "simple-icons";
import { FeatureVideo } from "@/components/FeatureVideo";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { Reveal } from "@/components/Reveal";
import { ChatGptMark } from "@/components/brand/AppLogos";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import { ConnectTabs } from "@/components/product/ConnectTabs";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { Faq } from "@/components/sections/Faq";
import { MCP_URL } from "@/lib/contact";
import { MCP_TOOLS } from "@/lib/mcp-tools";

const PATH = "/ai-apps";
const LEDE =
  "Ask Claude, ChatGPT, Cursor or any app that connects to remote MCP servers to run your automations, check how a run went or build a new automation. takewon does the work and the app shows you the result.";

/** The apps with their own setup steps in the docs. */
const AI_APPS = [
  { name: "Claude", mark: <BrandIcon icon={siClaude} /> },
  { name: "ChatGPT", mark: <ChatGptMark /> },
  { name: "Cursor", mark: <BrandIcon icon={siCursor} /> },
  { name: "Claude Code", mark: <BrandIcon icon={siClaude} /> },
  { name: "n8n", mark: <FileLogo name="n8n" size={22} /> },
];

/** The old way, in three cards, the way n8n opens its MCP page. */
const BEFORE = [
  ["Two apps, one job", "You plan the edit in your AI app, then do it again by hand in the editor."],
  ["The AI can't see your work", "It doesn't know your uploads, your automations or how the last run went, so you paste them in."],
  ["Tokens on every cut", "Editing with an AI assistant spends tokens on every cut, on every video."],
];

/** Rows of what it does, each with the facts the docs give. */
const ROWS = [
  {
    title: "Ask in plain words",
    body: "Run an automation on your latest upload, ask how a run went, or see what is waiting for your review. The finished files come back as links, and play in the chat where the app supports it.",
  },
  {
    title: "Build automations from the chat",
    body: "Describe an automation and the app saves it as a draft. Nothing runs until it is published, and it then runs on every new upload with plain editing steps, no AI on each video.",
  },
  {
    title: "It asks before it changes anything",
    body: "Before anything that changes, switches, starts, sends or decides something, the app asks you to confirm. It acts as you, in the one team you picked, and can't reach anything your account can't.",
  },
];

/** Asks from the docs, shown together under the three rows. */
const ASKS = ["Run my captions automation on my latest upload.", "How did that run go?", "Is anything waiting for my review?", "Build an automation that adds captions and a vertical crop to every new upload."];

/** From one ask to finished files, as the docs describe a run. */
const FLOW = ["You ask in your AI app", "It shows what it will do and asks you to confirm", "takewon runs the automation on your upload", "Clips wait in Review if the automation has an approval step", "The finished files come back as links"];

const QUESTIONS = [
  { q: "Do I need an API key?", a: "No. Every app signs in to takewon as you, with the same sign-in you use in the dashboard. There are no API keys to make or look after." },
  { q: "Which apps work?", a: "Claude, ChatGPT, Cursor, VS Code, Claude Code, n8n, and any app that connects to remote MCP servers." },
  { q: "Can it post to social networks?", a: "No. Runs give you files, and you post them. It also doesn't make videos from a text prompt: it works on your team's own recordings." },
  { q: "How do I remove access?", a: "Under Settings, MCP in the dashboard, every app you allowed is listed. Remove one and it stops working at once." },
];

const mcp = AROUND_TILES.find((t) => t.video === "mcp")!;

export const metadata: Metadata = productMetadata("Use from AI apps", LEDE, PATH);

export default function AiAppsProductPage() {
  return (
    <>
      <ProductHero href={PATH} title="Run takewon from inside your AI app" lede={LEDE} second={{ label: "View the setup guide", href: "/docs/ai-apps" }} />

      <section data-clip="Apps" className="fp-own" aria-label="AI apps">
        <div className="wrap">
          <ul className="pp-apps" aria-label="Works with">
            {AI_APPS.map((a) => (
              <li key={a.name}>
                {a.mark}
                {a.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Before" className="fp-own" aria-labelledby="before-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="before-title">An AI app on its own can&apos;t see your videos</h2>
          </Reveal>
          <ul className="fp-cards fp-cards-3">
            {BEFORE.map(([t, b]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Now" className="uc-jobs" aria-labelledby="now-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="now-title">Now the app works on your takewon</h2>
            <p className="sec-lead">{mcp.body}</p>
          </Reveal>
          <ol className="uc-job-list">
            <li className="uc-job" style={{ "--tone": "#efecff" } as React.CSSProperties}>
              <div className="uc-job-stage">
                <FeatureVideo name={mcp.video} label={mcp.alt} />
              </div>
              <div className="uc-job-text">
                <h3>Connect once</h3>
                <p>Paste one address into your app and sign in to takewon. The dashboard shows the address and the steps for each app.</p>
              </div>
            </li>
          </ol>
          <ul className="fp-cards fp-cards-3 pp-rows">
            {ROWS.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ul>
          <ul className="pp-asks pp-asks-row" aria-label="Things to ask">
            {ASKS.map((q) => (
              <li key={q}>&ldquo;{q}&rdquo;</li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Connect" className="fp-own" aria-labelledby="connect-title">
        <div className="wrap pp-connect">
          <div>
            <h2 id="connect-title">How to connect your AI app</h2>
            <p className="fp-lede">Each app takes the same address and signs in the same way. Pick yours.</p>
            <p>
              <Link href="/docs/ai-apps">The full setup guide</Link>
            </p>
          </div>
          <ConnectTabs url={MCP_URL} />
        </div>
      </section>

      <section data-clip="Flow" className="fp-own" aria-labelledby="flow-title">
        <div className="wrap">
          <h2 id="flow-title">From one ask to finished files</h2>
          <ol className="pp-flow">
            {FLOW.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
        </div>
      </section>

      <section data-clip="Tools" className="fp-own" aria-labelledby="pp-tools-title">
        <div className="wrap">
          <h2 id="pp-tools-title">Everything it can do</h2>
          <ul className="pp-tools">
            {MCP_TOOLS.map((t) => (
              <li key={t.group}>
                <h3>{t.group}</h3>
                <ul>
                  {t.items.map(([name]) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={QUESTIONS} />
      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
