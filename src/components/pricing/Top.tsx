import { HERO_TITLE } from "@/lib/pricing";
import { EDITIONS, TOP_LEDE, type Edition } from "./editions";
import { BrandIcon, icons } from "@/components/brand/Logo";
import { EditionTable } from "./EditionTable";
import { Tick } from "./shared";

/**
 * The top of /pricing: the headline, the three editions side by side, then a table of what each
 * edition includes. Laid out like n8n's: the paid self-hosted plan comes last, with no price
 * on the page, and buyers contact us (Chowderr, 2026-12-01). Editions follow the takewon repo's packages/license (paid features: team
 * members, more than one team, approvals, client review; every editing step, webhooks and MCP
 * are free in every edition, and Community has no user limit).
 */

export { EDITIONS, EDITION_TABLE, PAID_NAME, TOP_LEDE, type Cell, type Edition } from "./editions";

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

export function PricingTop() {
  return (
    <section data-clip="Pricing" className="pt" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="pt-head">
          <h1 id="pricing-title" className="pr-h1">
            {HERO_TITLE}
          </h1>
          <p className="pr-lede">{TOP_LEDE}</p>
        </div>

        <div className="pt-row">
          {EDITIONS.map((e) => (
            <article key={e.id} className={`pt-ed${e.id === "business" ? " is-key" : ""}`} aria-labelledby={`ed-${e.id}`}>
              <h2 id={`ed-${e.id}`} className="pr-plan-name">
                {e.name} <Status s={e.status} />
              </h2>
              <p className="pt-price">{e.price}</p>
              <p className="pt-price-note">{e.priceNote}</p>
              <p className="pr-plan-desc">{e.desc}</p>
              <EditionCta e={e} />
              <p className="pt-lead">{e.lead}</p>
              <ul className="pr-ticks">
                {e.items.map((s) => (
                  <li key={s}>
                    <Tick>{s}</Tick>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <EditionTable />
      </div>
    </section>
  );
}
