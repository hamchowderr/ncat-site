import { expect, test } from "@playwright/test";

// A link to another page opens that page at the top, wherever the visitor was on the last one.
const ROUTES: [string, string][] = [
  ["/", "/beta"],
  ["/features", "/pricing"],
  ["/pricing", "/features"],
];

for (const [from, to] of ROUTES) {
  test(`a footer link from the bottom of ${from} opens ${to} at the top`, async ({ page }) => {
    await page.goto(from);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
    await page.locator(`footer a[href="${to}"]`).first().click();
    await page.waitForURL(`**${to}`);
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBe(0);
  });
}

test("in-page anchors still scroll the page", async ({ page }) => {
  await page.goto("/features");
  const id = await page.evaluate(() => document.querySelector("section[id]")?.id);
  test.skip(!id, "no anchored section");
  await page.evaluate((i) => (location.hash = `#${i}`), id!);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});
