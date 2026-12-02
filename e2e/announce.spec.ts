import { expect, test } from "@playwright/test";

test("the banner says closed beta and stays on one or two lines", async ({ page }) => {
  await page.goto("/");
  const banner = page.locator(".announce");
  await expect(banner).toContainText("Closed beta · Invites going out now");
  await expect(banner).not.toContainText(/beta is open/i);
  const { height } = (await banner.boundingBox())!;
  expect(height).toBeLessThan(64);
});
