import { expect, test } from "@playwright/test";

// Chowderr 2026-12-02: the Academy is in the Resources menu as coming soon, with no courses yet
test("the Academy opens from Resources and says it is coming soon", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    const phone = page.locator("#mnav");
    await phone.getByRole("button", { name: "Resources" }).click();
    await phone.getByRole("link", { name: /^Academy.*Coming soon/ }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Resources" }).click();
    await page.getByRole("list", { name: "Resources" }).getByRole("link", { name: /^Academy.*Coming soon/ }).click();
  }
  await expect(page).toHaveURL(/\/academy$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("takewon Academy");
  await expect(page.getByText("Coming soon", { exact: true })).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
