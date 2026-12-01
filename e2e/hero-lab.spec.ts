import { expect, test } from "@playwright/test";

for (const v of ["a", "b", "c"]) {
  test(`hero lab direction ${v} shows the motto, the beta button and real media, with no sideways scroll`, async ({ page }) => {
    await page.goto(`/lab/hero?v=${v}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your content, social media ready.");
    await expect(page.locator(".hl").getByRole("link", { name: "Join the beta" })).toBeVisible();
    expect(await page.locator(".hl video").count()).toBeGreaterThan(0);
    const text = await page.locator(".hl").innerText();
    expect(text).not.toMatch(/toolkit/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
}

test("the hero lab is kept out of search", async ({ page }) => {
  await page.goto("/lab/hero");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
