import { expect, test } from "@playwright/test";

// The footer's product news box on desktop and phone: it fits without sideways scroll,
// sends the address to the app's double opt-in endpoint (answered here by the test), and
// asks the visitor to confirm from their inbox.

const ENDPOINT = "http://127.0.0.1:9/email/news/subscribe";

test("the footer box sends an address and asks the visitor to confirm by email", async ({ page }) => {
  const sent: unknown[] = [];
  await page.route(ENDPOINT, async (route) => {
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type" } });
    sent.push(route.request().postDataJSON());
    await route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ outcome: "ok" }) });
  });
  await page.goto("/");
  const box = page.getByRole("region", { name: "Product news" });
  await box.scrollIntoViewIfNeeded();
  await expect(box.getByText("We'll ask you to confirm first, and you can stop any time.", { exact: false })).toBeVisible();
  const wide = await page.evaluate(() => document.scrollingElement!.scrollWidth > innerWidth + 1);
  expect(wide, "the page scrolls sideways").toBe(false);
  const field = box.getByRole("textbox", { name: "Email Address" });
  expect(await field.evaluate((el) => getComputedStyle(el).fontSize)).toBe("16px");
  await field.fill("rosa@example.com");
  await box.getByRole("button", { name: "Subscribe" }).click();
  await expect(box.getByRole("status")).toContainText("Check your inbox");
  expect(sent).toEqual([{ email: "rosa@example.com", website: "" }]);
});

test("a wrong address is answered next to the box", async ({ page }) => {
  await page.route(ENDPOINT, (route) =>
    route.request().method() === "OPTIONS"
      ? route.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type" } })
      : route.fulfill({ status: 400, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ outcome: "invalid" }) }),
  );
  await page.goto("/pricing");
  const box = page.getByRole("region", { name: "Product news" });
  await box.getByRole("textbox", { name: "Email Address" }).fill("not-an-address");
  await box.getByRole("button", { name: "Subscribe" }).click();
  await expect(box.getByRole("alert")).toHaveText("That address doesn't look right.");
});

test("the box sits on the right of the mark on a wide screen, and straight under it on a phone", async ({ page, isMobile }) => {
  await page.goto("/");
  const box = page.getByRole("region", { name: "Product news" });
  await box.scrollIntoViewIfNeeded();
  const brand = (await page.locator(".foot-about").boundingBox())!;
  const news = (await box.boundingBox())!;
  const cols = (await page.locator(".foot-cols").boundingBox())!;
  const wrap = (await page.locator(".foot .wrap").boundingBox())!;
  if (isMobile) {
    expect(news.y).toBeGreaterThan(brand.y + brand.height - 1);
    expect(news.y + news.height).toBeLessThanOrEqual(cols.y);
  } else {
    expect(Math.abs(news.y - brand.y)).toBeLessThan(24);
    // right edge of the box lines up with the right edge of the footer
    expect(Math.abs(news.x + news.width - (wrap.x + wrap.width))).toBeLessThan(40);
  }
});

// Chowderr 2026-12-02: an animated footer; the name rises letter by letter and never widens the page
test("the footer name rises into view and fits the page", async ({ page }) => {
  await page.goto("/");
  const word = page.getByTestId("foot-word");
  await expect(word.locator(".foot-word-base > span").first()).toHaveCSS("opacity", "0");
  await word.scrollIntoViewIfNeeded();
  await expect(word).toHaveClass(/is-in/);
  await expect(word.locator(".foot-word-base > span").last()).toHaveCSS("opacity", "1", { timeout: 4000 });
  const vw = page.viewportSize()!.width;
  const box = (await word.locator(".foot-word-base").boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(vw);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(vw);
});

// Chowderr 2026-12-02: the light on the name changes through the social platforms' colours
test("the light on the footer name keeps sweeping and changes through the platform colours", async ({ page }) => {
  await page.goto("/");
  const word = page.getByTestId("foot-word");
  await word.scrollIntoViewIfNeeded();
  await expect(word).toHaveCSS("animation-iteration-count", "infinite");
  const glow = word.locator(".foot-word-glow");
  await expect(glow).toHaveCSS("animation-name", "foot-platforms");
  const seen = new Set<string>();
  for (let i = 0; i < 8; i++) {
    seen.add(await glow.evaluate((e) => getComputedStyle(e).color));
    await page.waitForTimeout(600);
  }
  // TikTok then Instagram within the first few seconds
  expect([...seen]).toEqual(expect.arrayContaining(["rgb(254, 44, 85)", "rgb(225, 48, 108)"]));
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("the footer name shows at once without moving", async ({ page }) => {
    await page.goto("/");
    const word = page.getByTestId("foot-word");
    await expect(word).toHaveClass(/is-still/);
    await expect(word.locator(".foot-word-base > span").first()).toHaveCSS("opacity", "1");
    await expect(word).toHaveCSS("animation-name", "none");
    await expect(word.locator(".foot-word-glow")).toHaveCSS("animation-name", "none");
  });
});
