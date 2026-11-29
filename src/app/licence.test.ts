import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Takewon is source-available (Sustainable Use License, paid features under the Takewon License),
// so the site may never call Takewon itself open source or name the old AGPL licence.
// "Open source" stays fine for the toolkit and other people's code.
const SRC = join(process.cwd(), "src");
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|css|md)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
const OTHERS = /toolkit|engine|tools|work underneath|GPL-2\.0|<span>/i;

describe("licence wording on the site", () => {
  it("never names the AGPL", () => {
    expect(files(SRC).filter((file) => /AGPL|Affero/i.test(readFileSync(file, "utf8")))).toEqual([]);
  });

  it("only calls the toolkit and other people's tools open source", () => {
    const offenders = files(SRC).flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .map((line, i) => ({ line, at: `${file}:${i + 1}` }))
        .filter(({ line }) => /open[ -]source/i.test(line) && !/not open source|isn’t open source/i.test(line) && !OTHERS.test(line))
        .map(({ at }) => at),
    );
    expect(offenders).toEqual([]);
  });

  it("never says the code is private: Takewon's repository is public and source-available", () => {
    const offenders = files(SRC).filter((file) => /private (code )?repositor/i.test(readFileSync(file, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("says what a licence key unlocks wherever buying is explained", () => {
    for (const name of ["components/sections/Faq.tsx", "components/sections/PricingPlans.tsx"]) {
      const text = readFileSync(join(SRC, name), "utf8");
      expect(text, name).toMatch(/licence key/);
      expect(text, name).toMatch(/team members, more than one team, approvals and client review/);
    }
  });
});
