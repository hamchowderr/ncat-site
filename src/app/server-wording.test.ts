// @vitest-environment node
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Chowderr 2026-11-27: takewon runs on your own computer, or on a server you own, and the machine running it
// must be on for automations to run. The site never says it needs no server, and never sends buyers to a
// rented or always-on machine as the only way.
const SRC = path.resolve(__dirname, "..");
const BANNED = [/no server (is )?(required|needed)/i, /always-on/i, /rented server/i, /server you host/i, /on your own server\b/i, /manage a server/i];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name) ? [p] : [];
  });
}

describe("server wording", () => {
  it("no page or component uses the old server wording", () => {
    const hits = files(SRC).flatMap((f) => {
      const text = readFileSync(f, "utf8");
      return BANNED.filter((re) => re.test(text)).map((re) => `${path.relative(SRC, f)}: ${re}`);
    });
    expect(hits).toEqual([]);
  });
});
