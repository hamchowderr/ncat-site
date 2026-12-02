import { expect, test } from "@playwright/test";

for (const id of ["summit", "kinn"]) {
  test(`/talks/${id} shows the talk inside the site`, async ({ page }) => {
    await page.goto(`/talks/${id}`);
    await expect(page.locator("header.nav")).toBeVisible();
    const talk = page.frameLocator(".talk-frame");
    await expect(talk.locator("h1")).toContainText("Edit and transform content for");
    const sideways = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(sideways).toBeLessThanOrEqual(0);
    // Scrolled so the talk sits under the header, the bottom bar never covers it.
    await page.locator(".talk-frame").evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 68));
    const gap = await page.evaluate(() => {
      const frame = document.querySelector(".talk-frame")!.getBoundingClientRect();
      const bar = document.querySelector(".tl")?.getBoundingClientRect();
      return bar ? bar.top - frame.bottom : 0;
    });
    expect(gap).toBeGreaterThanOrEqual(-1);
  });
}

test("the Resources menu opens a talk on the site", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    const phone = page.locator("#mnav");
    await phone.getByRole("button", { name: "Resources" }).click();
    await phone.getByRole("link", { name: /The KINN Talk/ }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Resources" }).click();
    await page.getByRole("list", { name: "Resources" }).getByRole("link", { name: /The KINN Talk/ }).click();
  }
  await expect(page).toHaveURL(/\/talks\/kinn$/);
});
