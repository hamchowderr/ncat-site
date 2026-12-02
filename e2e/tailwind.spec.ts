import { expect, test } from "@playwright/test";

// The animated icons carry Tailwind's inline-flex. Inside the site's .mi holder they must stay
// block, or a baseline gap makes the platform chips on /beta 7px taller than the rest.
test("animated icons keep their height with Tailwind loaded", async ({ page }) => {
  await page.goto("/beta");
  const displays = await page.locator(".mi > div").evaluateAll((els) => els.map((e) => getComputedStyle(e).display));
  expect(displays.length).toBeGreaterThan(0);
  expect(new Set(displays)).toEqual(new Set(["block"]));
});
