import { expect, test } from "@playwright/test";

// Chowderr 2026-12-02: an Academy like n8n's, reached from the Resources menu
test("the Academy opens from Resources, and a finished lesson stays ticked after a reload", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    const phone = page.locator("#mnav");
    await phone.getByRole("button", { name: "Resources" }).click();
    await phone.getByRole("link", { name: /^Academy/ }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Resources" }).click();
    await page.getByRole("list", { name: "Resources" }).getByRole("link", { name: /^Academy/ }).click();
  }
  await expect(page).toHaveURL(/\/academy$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("takewon Academy");
  await page.getByRole("link", { name: /Getting Started/ }).click();
  await expect(page).toHaveURL(/\/academy\/getting-started$/);
  const video = page.locator("video.ac-video");
  const src = await video.getAttribute("src");
  expect((await page.request.get(src!)).status()).toBe(200);
  await page.getByRole("button", { name: "Mark as done" }).click();
  await page.reload();
  await expect(page.getByText(/^1 of \d+ lessons done$/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await page.goto("/academy");
  await expect(page.getByRole("link", { name: /Getting Started/ })).toContainText("1 of");
});
