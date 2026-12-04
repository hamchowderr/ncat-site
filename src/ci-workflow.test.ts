// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const dir = join(process.cwd(), ".github/workflows");
const workflows = readdirSync(dir).filter((f) => /\.ya?ml$/.test(f));

describe("CI workflows", () => {
  it.each(workflows)("%s only reads the repository", (file) => {
    const text = readFileSync(join(dir, file), "utf8");
    expect(text).toMatch(/^permissions:\n {2}contents: read$/m);
  });

  // A workflow made only of run: steps (pr-standards.yml) has nothing to pin.
  it.each(workflows)("%s pins every action it uses to a commit", (file) => {
    const uses = [...readFileSync(join(dir, file), "utf8").matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]);
    for (const ref of uses) expect(ref).toMatch(/@[0-9a-f]{40}$/);
  });

  it("ci.yml uses at least one pinned action", () => {
    expect(readFileSync(join(dir, "ci.yml"), "utf8")).toMatch(/uses:\s*\S+@[0-9a-f]{40}/);
  });
});
