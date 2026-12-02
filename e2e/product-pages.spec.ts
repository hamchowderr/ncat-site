import { expect, test } from "@playwright/test";

// Chowderr 2026-12-02: every item under Product has its own page
const PAGES: [string, string, string][] = [
  ["/features", "Build it once. Every recording runs by itself.", "Features"],
  ["/how-it-works", "From a recording to clips for every feed", "How it works"],
  ["/ai-apps", "Run takewon from inside your AI app", "Use from AI apps"],
  ["/install", "Runs on your own computer, or on a server you own", "Install on your computer"],
];

for (const [path, h1] of PAGES) {
  test(`${path} shows its page and never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    for (let y = 0; y < 40; y++) await page.mouse.wheel(0, 700);
    await expect(page.locator("#early")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const [path, , label] of PAGES) {
  test(`the Product menu opens ${path}`, async ({ page, isMobile }) => {
    await page.goto("/pricing");
    if (isMobile) {
      await page.getByRole("button", { name: "Menu" }).click();
      await page.locator("#mnav").getByRole("button", { name: "Product" }).click();
      await page.locator("#mnav").getByRole("link", { name: new RegExp(`^${label}`) }).click();
    } else {
      await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Product" }).click();
      await page.getByRole("list", { name: "Product" }).getByRole("link", { name: new RegExp(`^${label}`) }).click();
    }
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}

test("on /features, picking an item shows its recording beside the list on a computer and under it on a phone", async ({ page, isMobile }) => {
  await page.goto("/features");
  const build = page.locator("#build");
  await build.getByRole("button", { name: "Your brand, set once" }).click();
  // on a phone the item that just closed keeps its recording for its 200ms close animation
  const video = isMobile ? build.locator("[data-state=open] > [data-slot=accordion-content] .fp-phone-stage video") : build.locator(".fp-stage video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("src", "/media/features/brand.mp4");
  await expect(build.locator(isMobile ? ".fp-stage" : ".fp-phone-stage").first()).toBeHidden();
});

test("on /ai-apps, the connect steps switch from one app to another", async ({ page }) => {
  await page.goto("/ai-apps");
  const tabs = page.getByRole("tablist", { name: "Connect an app" });
  await tabs.scrollIntoViewIfNeeded();
  await tabs.getByRole("tab", { name: "ChatGPT" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Developer mode");
});
