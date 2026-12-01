import { expect, test } from "@playwright/test";
import { HERO_TITLE, LIST_PRICE_LABEL } from "../src/lib/pricing";

for (const v of ["a", "b", "c"]) {
  test(`pricing top ${v}: headline, the editions, GitHub link, no old wording, no sideways scroll`, async ({ page }) => {
    await page.goto(`/pricing/top?v=${v}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(HERO_TITLE);
    const top = page.locator("section.pt");
    await expect(top).toContainText(LIST_PRICE_LABEL);
    await expect(top).toContainText("source-available");
    if (v === "c") await page.getByRole("tab", { name: /Community/ }).click();
    await expect(top.getByRole("link", { name: /Get the code on GitHub/ })).toHaveAttribute("href", /github\.com\/hamchowderr\/takewon/);
    const text = await top.innerText();
    expect(text).not.toMatch(/toolkit|open source|pay once|own it|no server/i);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(wide).toBeLessThanOrEqual(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator(".pr-hero")).toHaveCount(0);
  });
}
