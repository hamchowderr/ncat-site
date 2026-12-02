import type { Metadata } from "next";
import Link from "next/link";
import { siClaude, siCursor } from "simple-icons";
import { FeatureVideo } from "@/components/FeatureVideo";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { Reveal } from "@/components/Reveal";
import { ChatGptMark } from "@/components/brand/AppLogos";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { MCP_TOOLS } from "@/lib/mcp-tools";

const PATH = "/ai-apps";
const LEDE =
  "takewon has a connector for AI chat apps. Connect it once, then run your team’s automations, follow their runs and approve work by asking in Claude, ChatGPT, Cursor, n8n or any app that connects to remote MCP servers.";

/** The apps with their own setup steps in the docs. */
export const AI_APPS = [
  { name: "Claude", mark: <BrandIcon icon={siClaude} /> },
  { name: "ChatGPT", mark: <ChatGptMark /> },
  { name: "Cursor", mark: <BrandIcon icon={siCursor} /> },
  { name: "Claude Code", mark: <BrandIcon icon={siClaude} /> },
  { name: "n8n", mark: <FileLogo name="n8n" size={22} /> },
];

/** Asks from the docs, word for word. */
export const AI_ASKS = [
  "Run my captions automation on my latest upload.",
  "How did that run go?",
  "Is anything waiting for my review?",
  "Build an automation that adds captions and a vertical crop to every new upload.",
];

const mcp = AROUND_TILES.find((t) => t.video === "mcp")!;

export const metadata: Metadata = productMetadata("Use from AI apps", LEDE, PATH);

export default function AiAppsProductPage() {
  return (
    <>
      <ProductHero href={PATH} title="Run takewon from the AI chat app you use" lede={LEDE} />

      <section data-clip="Apps" className="uc-out" aria-labelledby="pp-apps-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="pp-apps-title">Works in the apps you already use</h2>
            <p className="sec-lead">Every app signs in to takewon as you, on the one team you pick. There are no API keys to make or look after.</p>
          </Reveal>
          <ul className="pp-apps" aria-label="AI apps">
            {AI_APPS.map((a) => (
              <li key={a.name}>
                {a.mark}
                {a.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Ask" className="uc-jobs" aria-labelledby="pp-ask-title">
        <div className="wrap">
          <ol className="uc-job-list">
            <li className="uc-job">
              <div className="uc-job-stage">
                <FeatureVideo name={mcp.video} label={mcp.alt} />
              </div>
              <div className="uc-job-text">
                <h2 id="pp-ask-title">Ask in plain words</h2>
                <ul className="pp-asks">
                  {AI_ASKS.map((q) => (
                    <li key={q}>&ldquo;{q}&rdquo;</li>
                  ))}
                </ul>
                <p>Finished files come back as links, and play in the chat where the app supports it.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section data-clip="Tools" className="uc-out" aria-labelledby="pp-tools-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="pp-tools-title">What it can do</h2>
          </Reveal>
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

      <section data-clip="Confirm" className="uc-without" aria-labelledby="pp-confirm-title">
        <div className="wrap">
          <h2 id="pp-confirm-title">It asks before it changes anything</h2>
          <p>
            Before anything that changes, switches, starts, sends or decides something, the app asks you to confirm. It can&apos;t reach another team, or
            anything your account can&apos;t. It doesn&apos;t post to social networks: runs give you files, and you post them.
          </p>
          <div className="uc-ctas">
            <Link className="btn dark" href="/docs/ai-apps">
              Set it up
            </Link>
          </div>
        </div>
      </section>

      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
