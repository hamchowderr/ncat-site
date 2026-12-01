"use client";

import { useState } from "react";
import { CODE_URL } from "@/lib/contact";
import { HERO_TITLE, LIST_PRICE_LABEL, RUNGS, SERVER_LINE } from "@/lib/pricing";
import { BrandIcon, icons } from "@/components/brand/Logo";
import { Tick } from "./shared";
import type { TopVariant } from "./top-variants";

/**
 * Three directions for the top of /pricing (the headline and the plans), shown at /pricing/top?v=a|b|c
 * for the owner to pick one. Editions follow how n8n.io presents its own (Community free on GitHub, a
 * paid licence key, hosted). Facts come from the app's packages/license and the site's pricing copy.
 */

export const TOP_LEDE =
  "takewon is source-available. Start free with the Community edition, turn on the team features with a one-time licence key, or let us run it for you.";

type Edition = {
  id: string;
  name: string;
  /** Shown as a chip beside the name; empty when the price already says it. */
  status: string;
  price: string;
  priceNote: string;
  desc: string;
  cta: { label: string; href: string; kind: "primary" | "ghost"; github?: boolean };
  items: string[];
};

export const EDITIONS: Edition[] = [
  {
    id: "community",
    name: "Community",
    status: "",
    price: "Free",
    priceNote: "Sustainable Use License",
    desc: `The source-available core. ${SERVER_LINE}`,
    cta: { label: "Get the code on GitHub", href: CODE_URL, kind: "ghost", github: true },
    items: ["Every editing step, the canvas and the agent", "Unlimited runs, no meter", "Webhooks and the MCP server", "One person per team"],
  },
  {
    id: "licence",
    name: "Licence key",
    status: "Beta",
    price: LIST_PRICE_LABEL,
    priceNote: "One-time, for your whole team",
    desc: "Everything in Community, plus the paid features in your own copy.",
    cta: { label: "Join the beta", href: "#early", kind: "primary" },
    items: [
      "Team members and more than one team",
      "Approvals and client review",
      "Updates included, for now",
      "Setup help by email from Chowderr",
      "A 4-week group cohort with Chowderr",
    ],
  },
  {
    id: "hosted",
    name: "Hosted",
    status: "Beta",
    price: "Credits",
    priceNote: "Details coming",
    desc: "We run takewon for you at app.takewon.com. It’s what beta testers use today.",
    cta: { label: "Tell me you’re interested", href: "#early", kind: "ghost" },
    items: ["Everything in the licence key", "We set it up and keep it running", "Starting credits included, for now", "Pay for what you process"],
  },
];

/** The smaller things: the free engine, social-clips and the skills plugin. The engine is never named here. */
const EXTRAS = RUNGS.filter((r) => r.name !== "Community edition").map((r) =>
  r.name === "The editing engine"
    ? { ...r, text: "The free editing engine under takewon. Run your own and we help you set it up by email, beta testers included; during the beta you can use ours." }
    : r,
);

function Status({ s }: { s: string }) {
  return s ? <span className="pr-plan-status">{s}</span> : null;
}

function EditionCta({ e }: { e: Edition }) {
  return (
    <a className={`btn ${e.cta.kind}`} href={e.cta.href}>
      {e.cta.github && <BrandIcon icon={icons.github} mono />}
      {e.cta.label}
    </a>
  );
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="pr-ticks">
      {items.map((s) => (
        <li key={s}>
          <Tick>{s}</Tick>
        </li>
      ))}
    </ul>
  );
}

function Head({ center = true }: { center?: boolean }) {
  return (
    <div className={`pt-head${center ? " is-center" : ""}`}>
      <h1 id="pricing-title" className="pr-h1">
        {HERO_TITLE}
      </h1>
      <p className="pr-lede">{TOP_LEDE}</p>
    </div>
  );
}

function Extras() {
  return (
    <div className="pt-extras">
      <h2>Also free, or coming</h2>
      <ul>
        {EXTRAS.map((r) => (
          <li key={r.name}>
            <h3>
              {r.name} <span className="pr-plan-status">{r.status}</span>
            </h3>
            <p>{r.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A · Editions, side by side: like n8n's plan row. Three columns of equal standing, the licence key on the violet wash. */
function TopA() {
  return (
    <section data-clip="Pricing" className="pt pt-a" aria-labelledby="pricing-title">
      <div className="wrap">
        <Head />
        <div className="pt-a-row">
          {EDITIONS.map((e) => (
            <article key={e.id} className={`pt-ed${e.id === "licence" ? " is-key" : ""}`} aria-labelledby={`ed-${e.id}`}>
              <h2 id={`ed-${e.id}`} className="pr-plan-name">
                {e.name} <Status s={e.status} />
              </h2>
              <p className="pt-price">{e.price}</p>
              <p className="pt-price-note">{e.priceNote}</p>
              <p className="pr-plan-desc">{e.desc}</p>
              <EditionCta e={e} />
              <Ticks items={e.items} />
            </article>
          ))}
        </div>
        <Extras />
      </div>
    </section>
  );
}

/** B · The key, then the rest: one wide panel for the licence key, with Community and Hosted as a quiet pair beneath. */
function TopB() {
  const [community, key, hosted] = EDITIONS;
  return (
    <section data-clip="Pricing" className="pt pt-b" aria-labelledby="pricing-title">
      <div className="wrap">
        <Head />
        <article className="pt-b-key" aria-labelledby="ed-licence">
          <div>
            <h2 id="ed-licence" className="pr-plan-name">
              {key.name} <Status s={key.status} />
            </h2>
            <p className="pt-price is-big">{key.price}</p>
            <p className="pt-price-note">{key.priceNote}</p>
            <p className="pr-plan-desc">{key.desc}</p>
            <EditionCta e={key} />
          </div>
          <Ticks items={key.items} />
        </article>
        <div className="pt-b-pair">
          {[community, hosted].map((e) => (
            <article key={e.id} className="pt-b-small" aria-labelledby={`ed-${e.id}`}>
              <div>
                <h2 id={`ed-${e.id}`} className="pr-plan-name">
                  {e.name} <Status s={e.status} />
                </h2>
                <p className="pt-price-note">
                  {e.price} · {e.priceNote}
                </p>
                <p className="pr-plan-desc">{e.desc}</p>
              </div>
              <EditionCta e={e} />
            </article>
          ))}
        </div>
        <Extras />
      </div>
    </section>
  );
}

/** C · Choose how you run it: three choices on the left, the chosen edition's panel on the right. */
function TopC() {
  const [at, setAt] = useState(1);
  const e = EDITIONS[at];
  return (
    <section data-clip="Pricing" className="pt pt-c" aria-labelledby="pricing-title">
      <div className="wrap">
        <Head center={false} />
        <div className="pt-c-grid">
          <div className="pt-c-pick" role="tablist" aria-label="Editions">
            {EDITIONS.map((x, i) => (
              <button key={x.id} type="button" role="tab" id={`tab-${x.id}`} aria-selected={i === at} aria-controls="pt-c-panel" onClick={() => setAt(i)}>
                <span className="pt-c-name">{x.name}</span>
                <span className="pt-c-price">
                  {x.price} · {x.priceNote}
                </span>
              </button>
            ))}
          </div>
          <article id="pt-c-panel" role="tabpanel" aria-labelledby={`tab-${e.id}`} className={`pt-c-panel${e.id === "licence" ? " is-key" : ""}`}>
            <h2 className="pr-plan-name">
              {e.name} <Status s={e.status} />
            </h2>
            <p className="pt-price is-big">{e.price}</p>
            <p className="pt-price-note">{e.priceNote}</p>
            <p className="pr-plan-desc">{e.desc}</p>
            <EditionCta e={e} />
            <Ticks items={e.items} />
          </article>
        </div>
        <Extras />
      </div>
    </section>
  );
}

export function PricingTop({ v }: { v: TopVariant }) {
  return v === "a" ? <TopA /> : v === "b" ? <TopB /> : <TopC />;
}
