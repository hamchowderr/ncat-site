// @vitest-environment node
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// The product is called takewon, written lowercase everywhere like n8n, also at the start of a
// sentence (Chowderr, 2026-11-28). Earlier working names must not show up anywhere on the site.
const ROOT = path.resolve(__dirname, "../..");
const OLD_NAMES = [
  /NCA Toolkit Dashboard/i,
  /\bNCAT?[-_ ]?Dashboard\b/i,
  /\bKontifi\b/i,
  /\bKontentifi\b/i,
];

// The capitalised spelling. Code identifiers such as WhyTakewon and TAKEWON_BETA_URL don't match it.
const CAPITALISED = /\bTakewon\b/;

// Names that exist outside this site's copy and must be written exactly as they are.
const LITERAL_NAMES = [
  "X-Takewon-Token", // HTTP header the app reads
  "X-Takewon-Signature", // HTTP header the app sends
  "Takewon Backups", // folder the desktop app makes in Documents
  "drag Takewon from Applications", // the desktop app's installed name (its productName)
  "uninstall Takewon.", // the same name in Windows Installed apps
  "Takewon Site Prototype.html", // design prototype file name
  "Takewon License", // the licence's own name, as its LICENSE file gives it
];

const SKIP = new Set([
  "node_modules",
  ".next",
  ".git",
  ".vercel",
  "test-results",
  "playwright-report",
]);

function filesUnder(dir: string, skip: Set<string> = SKIP): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out.push(...filesUnder(full, skip));
    else if (
      /\.(tsx?|mjs|css|json|md|ya?ml|example)$/.test(name) &&
      !full.endsWith("product-name.test.ts")
    )
      out.push(full);
  }
  return out;
}

describe("product name", () => {
  it("leaves no old product name on the site", () => {
    const found: string[] = [];
    // The whole repo: pages, tests, and the design and product notes agents read.
    for (const file of filesUnder(ROOT)) {
      const text = readFileSync(file, "utf8");
      for (const old of OLD_NAMES)
        if (old.test(text))
          found.push(`${path.relative(ROOT, file)}: ${old.source}`);
    }
    expect(found).toEqual([]);
  });

  it("writes takewon lowercase in every page, test, email and doc, apart from literal names", () => {
    const found: string[] = [];
    // JSX text, string literals, metadata, alt text, share-card text, emails and markdown.
    // .impeccable/ is generated from DESIGN.md by the Impeccable skill, so it follows DESIGN.md.
    for (const file of filesUnder(ROOT, new Set([...SKIP, ".impeccable"]))) {
      readFileSync(file, "utf8")
        .split("\n")
        .forEach((line, i) => {
          let rest = line;
          for (const name of LITERAL_NAMES) rest = rest.split(name).join("");
          if (CAPITALISED.test(rest))
            found.push(`${path.relative(ROOT, file)}:${i + 1}: ${line.trim()}`);
        });
    }
    expect(found).toEqual([]);
  });

  it("names takewon, lowercase, in the site title and the share card", () => {
    const layout = readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8");
    expect(layout).toContain('default: "takewon: Your content, social media ready."');
    expect(layout).toContain('template: "%s · takewon"');
    expect(layout).toContain('siteName: "takewon"');
    const card = readFileSync(path.join(ROOT, "src/lib/shareCard.tsx"), "utf8");
    expect(card).toContain('eyebrow: "takewon"');
  });
});
