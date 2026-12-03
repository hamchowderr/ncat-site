import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

// Next.js 16 keeps CSS smooth scrolling during route changes unless <html> opts out with this
// attribute, which left new pages opening part-way down. globals.css sets smooth scrolling.
test("the root layout lets Next.js reset scroll on navigation", () => {
  const layout = readFileSync(join(__dirname, "layout.tsx"), "utf8");
  const css = readFileSync(join(__dirname, "globals.css"), "utf8");
  if (/scroll-behavior:\s*smooth/.test(css)) {
    expect(layout).toMatch(/<html[^>]*data-scroll-behavior="smooth"/);
  }
});
