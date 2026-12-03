import { expect, test } from "@playwright/test";

test("the privacy policy shows Google's Limited Use statement", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("heading", { level: 2, name: "Google" })).toBeVisible();
  await expect(page.getByText("including the Limited Use requirements", { exact: false })).toBeVisible();
  const link = page.getByRole("link", { name: "Google API Services User Data Policy" });
  await expect(link).toHaveAttribute("href", "https://developers.google.com/terms/api-services-user-data-policy");
  const sideways = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(sideways).toBe(false);
});
