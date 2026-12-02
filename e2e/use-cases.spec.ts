import { expect, test } from "@playwright/test";
import { CASES } from "../src/components/sections/use-case-data";

// Chowderr 2026-12-02: every group has its own page, reached from the menu and the homepage
for (const c of CASES) {
  test(`/use-cases/${c.id} shows its recordings and never scrolls sideways`, async ({ page }) => {
    await page.goto(`/use-cases/${c.id}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(c.title);
    await expect(page.locator(".uc-job video")).toHaveCount(4);
    for (let y = 0; y < 30; y++) await page.mouse.wheel(0, 700);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("the homepage use case links to its page", async ({ page, isMobile }) => {
  await page.goto("/");
  const link = isMobile ? page.locator("#use-cases-agencies").getByRole("link", { name: "More for Editing Agencies" }) : (await page.getByRole("tab", { name: "Editing Agencies" }).click(), page.locator("#case-panel").getByRole("link", { name: "More for Editing Agencies" }));
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(/\/use-cases\/agencies$/);
});
