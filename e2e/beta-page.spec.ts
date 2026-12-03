import { expect, test } from "@playwright/test";

test("the beta page renders without errors or sideways scroll", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/beta");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Help build takewon.");
  await expect(page.locator("#early form.ea")).toBeVisible();
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  expect(errors).toEqual([]);
});

test("Apply for the beta brings the form into view, with no pop-up", async ({ page }) => {
  await page.goto("/beta");
  await page.getByRole("link", { name: "Apply for the Beta" }).click();
  await expect(page.locator("#early")).toBeInViewport();
  await expect(page.locator("[role=dialog]")).toHaveCount(0);
  await expect(page.getByLabel(/name/i).first()).toBeVisible();
});

test("arriving at /beta#early lands on the form", async ({ page }) => {
  await page.goto("/beta#early", { waitUntil: "load" });
  await expect(page.locator("#early h2")).toBeInViewport();
});

test("the form on the beta page takes the first step", async ({ page }) => {
  await page.goto("/beta#early");
  const form = page.locator("#early form.ea");
  await form.getByRole("button", { name: /next|continue/i }).first().click();
  // an empty first step says what is missing instead of moving on
  await expect(form.locator("[data-slot=field-error]").first()).toBeVisible();
});

test("every link on the beta page points at a real page or section", async ({ page, request }) => {
  await page.goto("/beta");
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
  for (const href of new Set(hrefs)) {
    if (/^(https?|mailto):/.test(href)) continue;
    const [p, hash] = href.split("#");
    if (p) expect((await request.get(p)).status(), href).toBe(200);
    if (hash && !p) expect(await page.locator(`#${hash}`).count(), href).toBeGreaterThan(0);
  }
});

test("the steps after applying slide sideways as you scroll on wide screens, and swipe with snap on phones", async ({ page, isMobile }) => {
  await page.goto("/beta");
  const track = page.locator("#after .beta-after");
  if (isMobile) {
    const snap = await track.evaluate((el) => getComputedStyle(el).scrollSnapType);
    expect(snap).toContain("x");
    expect(await track.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
    return;
  }
  await expect(page.locator("#after .beta-hscroll.rich")).toHaveCount(1);
  const xAt = () => track.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
  await page.locator("#after").scrollIntoViewIfNeeded();
  const start = await page.locator("#after .beta-hscroll").evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  await page.evaluate((y) => window.scrollTo(0, y), start);
  await page.waitForTimeout(400);
  const before = await xAt();
  await page.evaluate((y) => window.scrollTo(0, y + window.innerHeight), start);
  await page.waitForTimeout(600);
  expect(await xAt()).toBeLessThan(before - 100);
});

test("the beta page has its scroll effects: progress bar, sticky steps beside the recordings, icons", async ({ page, isMobile }) => {
  await page.goto("/beta");
  await expect(page.locator(".beta-progress")).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await expect
    .poll(() => page.locator(".beta-progress").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a))
    .toBeGreaterThan(0.15);
  expect(await page.locator("#deal .beta-icon svg").count()).toBe(7);
  if (!isMobile) {
    expect(await page.locator(".beta-sticky-list").evaluate((el) => getComputedStyle(el).position)).toBe("sticky");
  }
});
