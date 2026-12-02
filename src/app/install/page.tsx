import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Monitor, Server } from "lucide-react";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { Reveal } from "@/components/Reveal";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";
import { MACHINE } from "@/lib/docs";

const PATH = "/install";
const LEDE =
  "takewon runs in Docker on a Mac, a Windows 10 or 11 PC or Linux, or on a Linux server you rent. The machine running it must be on for automations to run.";
const QUESTIONS = ["Where does takewon run?", "Can I read and change the code?", "What do I pay for?"];

/** The three install guides in the docs. */
export const INSTALL_WAYS = [
  {
    href: "/docs/install",
    name: "With the desktop app",
    line: "It checks your computer, takes your storage and model key, starts takewon and keeps the computer awake.",
    icon: <Monitor size={20} />,
  },
  {
    href: "/docs/install-server",
    name: "On a server you own",
    line: "A Linux server you rent, so automations keep running while your own computer is off.",
    icon: <Server size={20} />,
  },
  {
    href: "/docs/install-with-ai",
    name: "With your AI agent",
    line: "Two prompts to paste into Claude Code, Codex or Cursor: one for your computer, one for a server.",
    icon: <Bot size={20} />,
  },
];

export const metadata: Metadata = productMetadata("Install on your computer", LEDE, PATH);

export default function InstallProductPage() {
  return (
    <>
      <ProductHero href={PATH} title="Runs on your own computer, or on a server you own" lede={LEDE} />

      <section data-clip="Ways" className="uc-out" aria-labelledby="pp-ways-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="pp-ways-title">Three ways to install</h2>
          </Reveal>
          <ul className="mm-grid uc-more-grid">
            {INSTALL_WAYS.map((w) => (
              <li key={w.href}>
                <Link className="mm-card" href={w.href}>
                  <span className="mm-icon" aria-hidden="true" inert>
                    {w.icon}
                  </span>
                  <span className="mm-name">{w.name}</span>
                  <span className="mm-line">{w.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Needs" className="uc-out" aria-labelledby="pp-needs-title">
        <div className="wrap pp-needs">
          <h2 id="pp-needs-title">What it needs</h2>
          <table className="doc-table" aria-label="The computer it needs">
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col">Smallest</th>
                <th scope="col">Comfortable for a team</th>
              </tr>
            </thead>
            <tbody>
              {MACHINE.map((row) => (
                <tr key={row.part}>
                  <td>{row.part}</td>
                  <td data-label="Smallest">{row.smallest}</td>
                  <td data-label="Comfortable for a team">{row.team}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul>
            <li>A storage bucket: Cloudflare R2, AWS S3, DigitalOcean Spaces, Backblaze B2 or MinIO.</li>
            <li>An Anthropic API key for the agent.</li>
            <li>A domain on Cloudflare, or web addresses of your own.</li>
          </ul>
          <p>
            Everything is listed in <Link href="/docs/requirements">What you need</Link>.
          </p>
        </div>
      </section>

      <section data-clip="Editions" className="uc-without" aria-labelledby="pp-editions-title">
        <div className="wrap">
          <h2 id="pp-editions-title">Free, or with the licence key</h2>
          <p>
            takewon is source-available. The free Community edition runs every editing step, automations, webhooks and the agent for one person. The paid
            licence key adds team members, more than one team, approvals by named teammates and client review.
          </p>
          <div className="uc-ctas">
            <Link className="btn" href="/docs/editions">
              Compare editions
            </Link>
          </div>
        </div>
      </section>

      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />
      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
