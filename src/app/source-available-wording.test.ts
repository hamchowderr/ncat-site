// @vitest-environment node
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// takewon is source-available: buyers get a licence key for its paid features, not ownership of the
// product. "Pay once, own it" wording is retired across the site (Chowderr, 2026-12-01).
const SRC = path.resolve(__dirname, "..");
const BANNED = [/pay once/i, /\bown it\b/i, /own your version/i, /own a copy/i];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(tsx?|md)$/.test(f) && !/\.test\./.test(f) ? [p] : [];
  });
}

describe("source-available wording", () => {
  it("never says pay once, own it or own your version", () => {
    const hits: string[] = [];
    for (const f of files(SRC)) {
      const text = readFileSync(f, "utf8");
      for (const re of BANNED) if (re.test(text)) hits.push(`${path.relative(SRC, f)}: ${re}`);
    }
    expect(hits).toEqual([]);
  });
});
