// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { STEPS } from "./early-access";

// Chowderr 2026-11-27, "it seems like a step 4 is missing": the form went from four steps to
// three, but the progress bar and the closing section kept four columns, so a blank fourth slot
// sat at the end of each. The two grids now get one column per step, whatever STEPS holds.
const css = readFileSync(path.resolve(__dirname, "../app/globals.css"), "utf8").replace(/\r\n/g, "\n");

/** The declarations of the first top-level rule for exactly this selector. */
function rule(selector: string) {
  const at = css.indexOf(`\n${selector} {`);
  expect(at, selector).toBeGreaterThanOrEqual(0);
  return css.slice(at, css.indexOf("}", at));
}

describe("step grids", () => {
  it("the form has three steps", () => {
    expect(STEPS.map((s) => s.title)).toEqual(["About you", "Your content", "Last thing"]);
  });

  for (const selector of [".ea-progress", ".early-steps"]) {
    it(`${selector} makes one column per step, with no fixed column count`, () => {
      const r = rule(selector);
      expect(r).toMatch(/grid-auto-flow:\s*column/);
      expect(r).toMatch(/grid-auto-columns:\s*minmax\(0,\s*1fr\)/);
      expect(r).not.toMatch(/grid-template-columns/);
    });
  }
});
