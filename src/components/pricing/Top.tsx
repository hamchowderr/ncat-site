import { Check, Minus } from "lucide-react";
import { CODE_URL, CONTACT_HREF } from "@/lib/contact";
import { HERO_TITLE, SERVER_LINE } from "@/lib/pricing";
import { BrandIcon, icons } from "@/components/brand/Logo";
import { Tick } from "./shared";

/**
 * The top of /pricing: the headline, the three editions side by side, then a table of what each
 * edition includes. Laid out like n8n's: the paid self-hosted plan comes last, with no price
 * on the page, and buyers contact us (Chowderr, 2026-12-01). Editions follow the takewon repo's packages/license (paid features: team
 * members, more than one team, approvals, client review; every editing step, webhooks and MCP
 * are free in every edition, and Community has no user limit).
 */

/** The paid self-hosted edition's name. The licence key is only how it is delivered. */
export const PAID_NAME = "Business";

export const TOP_LEDE =
  `takewon is source-available. Start free with the Community edition, let us run it for you, or talk to us about ${PAID_NAME} for your own copy.`;

type Edition = {
  id: "community" | "hosted" | "business";
  name: string;
  /** Shown as a chip beside the name; empty when the price already says it. */
  status: string;
  price: string;
  priceNote: string;
  desc: string;
  cta: { label: string; href: string; kind: "primary" | "ghost"; github?: boolean };
  /** The line above the ticks, e.g. "Everything in Community, plus". */
  lead: string;
  items: string[];
};

export const EDITIONS: Edition[] = [
  {
    id: "community",
    name: "Community",
    status: "",
    price: "Free",
    priceNote: "Sustainable Use License",
    desc: `The source-available core, for one person per team. ${SERVER_LINE}`,
    cta: { label: "Get the code on GitHub", href: CODE_URL, kind: "ghost", github: true },
    lead: "What you get",
    items: [
      "Every editing step: cuts, captions, reframes and clips",
      "The canvas and the agent that sets up your automations",
      "Ready-made automations to start from",
      "Runs on every new recording, or on a schedule",
      "Unlimited runs, no meter",
      "Webhooks and the MCP server",
      "The desktop app for Mac, Windows and Linux",
      "Any number of people, each in a team of their own",
    ],
  },
  {
    id: "hosted",
    name: "Hosted",
    status: "Beta",
    price: "Credits",
    priceNote: "Details coming",
    desc: "We run takewon for you. It’s what beta testers use today.",
    cta: { label: "Tell me you’re interested", href: "#early", kind: "ghost" },
    lead: "Everything in Community, plus",
    items: [
      "Team members and more than one team",
      "Approvals and client review",
      "We set it up and keep it running",
      "Updates arrive on their own",
      "Starting credits included, for now",
      "Pay for what you process",
      "The desktop app for Mac, Windows and Linux",
    ],
  },
  {
    id: "business",
    name: PAID_NAME,
    status: "Beta",
    price: "Contact us",
    priceNote: "One-time licence, for your whole team",
    desc: "The paid features, turned on in your own copy. One price however big your team is.",
    cta: { label: "Contact us", href: CONTACT_HREF, kind: "primary" },
    lead: "Everything in Community, plus",
    items: [
      "Team members in one team",
      "More than one team, one for each client",
      "Approvals before anything goes out",
      "Client review",
      "A written licence for client work",
      "Updates included, for now",
      "Setup help by email from Chowderr",
      "A 4-week group cohort with Chowderr",
    ],
  },
];

/** What each edition includes, in the order Community, Hosted, Business. A string is shown as written. */
type Cell = boolean | string;
export const EDITION_TABLE: { group: string; rows: [string, Cell, Cell, Cell][] }[] = [
  {
    group: "Editing and automations",
    rows: [
      ["Every editing step", true, true, true],
      ["The canvas and the agent", true, true, true],
      ["Ready-made automations", true, true, true],
      ["Runs on every new recording or on a schedule", true, true, true],
      ["Runs", "Unlimited", "Credits", "Unlimited"],
      ["Webhooks and the MCP server", true, true, true],
    ],
  },
  {
    group: "Teams and clients",
    rows: [
      ["People who can sign in", "Any number", "Any number", "Any number"],
      ["Members in a team", "Just you", "Any number", "Any number"],
      ["More than one team", false, true, true],
      ["Approvals", false, true, true],
      ["Client review", false, true, true],
    ],
  },
  {
    group: "Where it runs",
    rows: [
      ["The desktop app for Mac, Windows and Linux", true, true, true],
      ["Runs on your own computer", true, false, true],
      ["A server you own", true, false, true],
      ["We run it for you", false, true, false],
      ["Read and change the code", true, false, true],
    ],
  },
  {
    group: "Help",
    rows: [["4-week group cohort with Chowderr", false, false, true]],
  },
];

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

function Mark({ v }: { v: Cell }) {
  if (typeof v === "string") return <span className="pt-cell-text">{v}</span>;
  return v ? (
    <span className="pt-mark is-yes">
      <Check size={13} strokeWidth={3} aria-hidden="true" />
      <span className="sr">Included</span>
    </span>
  ) : (
    <span className="pt-mark">
      <Minus size={13} strokeWidth={3} aria-hidden="true" />
      <span className="sr">Not included</span>
    </span>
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

        <div className="pt-table-wrap">
          <h2 className="pt-table-title" id="editions-title">
            What each edition includes
          </h2>
          <div className="pt-table-scroll">
            <table className="pt-table" aria-labelledby="editions-title">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr">Feature</span>
                  </th>
                  {EDITIONS.map((e) => (
                    <th scope="col" key={e.id} className={e.id === "business" ? "is-key" : undefined}>
                      {e.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {EDITION_TABLE.map((g) => (
                <tbody key={g.group}>
                  <tr className="pt-group">
                    <th scope="colgroup" colSpan={4}>
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => (
                        <td key={i} className={i === 2 ? "is-key" : undefined}>
                          <Mark v={c} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
