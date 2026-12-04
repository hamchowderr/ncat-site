import { expect, test, type Page } from "@playwright/test";
import { COMPARE, FOUNDING_ENDS_AT, FOUNDING_PRICE, GET } from "../src/lib/pricing";
import { EDITIONS } from "../src/components/pricing/Top";

const norm = (s: string) => s.replace(/\s+/g, " ");

test("pricing shows the three editions and the comparison, with the lowercase name and the owner's server wording", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Read the code. Run it on your own computer.");
  const text = norm(await page.locator("main").innerText());
  for (const line of [...EDITIONS.flatMap((e) => [e.name, e.price, e.priceNote, e.desc, ...e.items]), ...COMPARE.flat(), "Compared with a typical clipping app", "Join the Beta", "Tell Me You’re Interested"])
    expect(text, line).toContain(norm(line));
  expect(text).not.toMatch(/\bTakewon\b/);
  expect(text).not.toMatch(/no server (required|needed)|rented server|server you host|always-on/i);
  expect(text).toContain("Runs on your own computer, or on a server you own");
  expect(await page.title()).toBe("Pricing · takewon");
});

// Chowderr 2026-12-01: direction A, more detailed, with no "Also free, or coming" and no app address.
test("the editions sit side by side on a computer and stack on a phone, with the table under them", async ({ page, isMobile }) => {
  await page.goto("/pricing");
  const cards = page.locator(".pt-ed");
  await expect(cards).toHaveCount(3);
  const tops = await cards.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  if (isMobile) expect(new Set(tops).size).toBe(3);
  else expect(new Set(tops).size).toBe(1);
  // Chowderr 2026-12-01: like n8n, the paid plan comes last, with no price, and buyers contact us
  await expect(cards.last()).toHaveClass(/is-key/);
  await expect(cards.last().getByRole("link", { name: "Contact Us" })).toHaveAttribute("href", "mailto:support@takewon.com");
  expect(await page.locator("main").innerText()).not.toMatch(/\$\s?\d/);
  await expect(page.locator(".pt-ed").first().getByRole("link", { name: "Get the Code on GitHub" })).toHaveAttribute("href", "https://github.com/hamchowderr/takewon");
  await expect(page.getByRole("table", { name: "What each edition includes" })).toBeVisible();
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/Also free, or coming|app\.takewon\.com|toolkit/i);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("the founding placeholder and the list price show, and no price is struck through", async ({ page }) => {
  await page.clock.setFixedTime(Date.parse(FOUNDING_ENDS_AT) - 60 * 60_000);
  await page.goto("/pricing/lab");
  await expect(page.locator(".pr-hero .pr-price-amt")).toHaveText(FOUNDING_PRICE);
  await expect(page.locator(".pr-hero")).toContainText("Then $1,500, paid once.");
  await expect(page.locator(".pr-hero [role=timer]")).toBeVisible();
  const struck = await page.evaluate(() => Array.from(document.querySelectorAll("main *")).filter((e) => getComputedStyle(e).textDecorationLine.includes("line-through")).length);
  expect(struck).toBe(0);
});

test("after the founding window closes, only the list price shows", async ({ page }) => {
  await page.clock.setFixedTime(Date.parse(FOUNDING_ENDS_AT) + 60 * 60_000);
  await page.goto("/pricing/lab");
  await expect(page.locator(".pr-hero .pr-price-amt")).toHaveText("$1,500");
  await expect(page.locator(".pr-hero [role=timer]")).toHaveCount(0);
});

// Chowderr 2026-12-02: /pricing is short (editions, table, comparison, questions, beta form); the longer sections stay on the lab page
/** What-you-get parts: tabs on a wide screen; on a phone each part opens under its own button. */
function getParts(page: Page, isMobile: boolean) {
  return isMobile ? page.getByRole("list", { name: "What you get" }).getByRole("button") : page.getByRole("tablist", { name: "What you get" }).getByRole("tab");
}

test("what you get shows every part with its status, and picking one swaps the panel", async ({ page, isMobile }) => {
  await page.goto("/pricing/lab");
  // nothing moves on by itself: the first part is still picked after a wait
  const tabs = getParts(page, isMobile);
  const picked = isMobile ? "aria-expanded" : "aria-selected";
  const first = tabs.first();
  await first.scrollIntoViewIfNeeded();
  await page.waitForTimeout(5000);
  await expect(first).toHaveAttribute(picked, "true");
  await expect(tabs).toHaveCount(GET.length);
  await tabs.nth(5).click();
  await expect(tabs.nth(5)).toHaveAttribute(picked, "true");
  if (isMobile) {
    // on a phone the picked part opens under its own row
    await expect(tabs.nth(5).locator("xpath=..").locator(".pr-get-inline")).toContainText(GET[5]!.text);
    await expect(page.locator(".pr-get-inline")).toHaveCount(1);
  } else {
    await expect(page.locator("#get-panel h3", { hasText: GET[5]!.title })).toBeVisible();
    await expect(page.locator("#get-panel h3")).toHaveCount(1);
  }
});

// the calculator is built on the list price, so it lives on the lab page only (Chowderr 2026-12-01: no price on /pricing)
test("the team slider grows the AI plan bill while takewon stays one payment", async ({ page }) => {
  await page.goto("/pricing/lab");
  const slider = page.locator("#ppl-bars");
  await slider.scrollIntoViewIfNeeded();
  await slider.fill("5");
  await expect(page.locator(".pr-calc-col").first()).toContainText("$1,000", { timeout: 5000 });
  await page.getByRole("button", { name: /Claude Max/ }).click();
  await expect(page.locator(".pr-calc-col").first()).toContainText("$6,000", { timeout: 5000 });
  await expect(page.locator(".pr-calc-col.is-us")).toContainText("$0");
});

test.describe("at 390 px wide", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("the page is exactly as wide as the screen", async ({ page }) => {
    for (const path of ["/pricing", "/pricing/lab"]) {
      await page.goto(path);
      // scroll through so every entrance and beam has run
      for (let y = 0; y < 40; y++) await page.mouse.wheel(0, 600);
      await page.waitForTimeout(800);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(390);
    }
  });
});

test("nothing scrolls the page sideways", async ({ page }) => {
  for (const path of ["/pricing", "/pricing/lab"]) {
    await page.goto(path);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over, path).toBeLessThanOrEqual(0);
  }
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("everything shows at once, nothing loops and recordings stay paused", async ({ page, isMobile }) => {
    await page.goto("/pricing");
    for (const sel of [".pt h1", ".pr-ticks li", ".pt-table tbody tr", ".pr-cmp-table tbody tr"]) {
      const first = page.locator(sel).first();
      await first.scrollIntoViewIfNeeded();
      await expect(first).toHaveCSS("opacity", "1");
    }
    await page.goto("/pricing/lab");
    const piece = page.locator(".pr-stack-piece").first();
    await piece.scrollIntoViewIfNeeded();
    await expect(piece).toHaveCSS("opacity", "1");
    // the headline words are not blurred and the bill shows its final number
    expect(await page.locator(".pr-te-w").first().evaluate((e) => getComputedStyle(e).filter)).not.toMatch(/blur\([1-9]/);
    const playing = await page.evaluate(() => Array.from(document.querySelectorAll("video")).filter((v) => !v.paused).length);
    expect(playing).toBe(0);
    // the what-you-get list never moves on by itself
    const tabs = getParts(page, isMobile);
    await tabs.first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(5000);
    await expect(tabs.first()).toHaveAttribute(isMobile ? "aria-expanded" : "aria-selected", "true");
  });
});

test("the lab page switches each section between its variants and keeps the choice in the address", async ({ page }) => {
  await page.goto("/pricing/lab");
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
  const bar = page.getByRole("group", { name: "Plans and free options variants" });
  await bar.getByRole("button", { name: /^3/ }).click();
  await expect(bar.getByRole("button", { name: /^3/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-part="plans"] .pr-ladder')).toBeVisible();
  await expect(page).toHaveURL(/plans=3/);
  await page.goto("/pricing/lab?compare=2");
  await expect(page.locator('[data-part="compare"] .pr-cmp-switch')).toBeVisible();
});

test("what you get says your own copy runs through the desktop app, and lists brand kits", async ({ page }) => {
  await page.goto("/pricing/lab");
  // textContent: on a phone the line sits in a closed answer, which stays in the page
  const text = norm((await page.locator("main").textContent()) ?? "");
  expect(text).toContain("through the desktop app");
  expect(text).toContain("Brand kits");
  expect(text).not.toContain("Your brand, set once");
});

test("/pricing keeps only the editions, the table, the comparison, the questions and the beta form", async ({ page }) => {
  await page.goto("/pricing");
  const parts = await page.locator("main [data-clip]").evaluateAll((els) => els.map((e) => e.getAttribute("data-clip")));
  expect(parts).toEqual(["Pricing", "Compare", "FAQ", "Beta"]);
  await expect(page.getByRole("tablist", { name: "What you get" })).toHaveCount(0);
});

// Chowderr 2026-12-02: a Cloud and Self-hosted switch on the table, like n8n's
test("the table switches between Cloud and Self-hosted and a link keeps the view", async ({ page }) => {
  await page.goto("/pricing");
  const table = page.getByRole("table", { name: "What each edition includes" });
  const switcher = page.getByRole("tablist", { name: "Where it runs" });
  await expect(switcher.getByRole("tab", { name: "Cloud" })).toHaveAttribute("aria-selected", "true");
  await expect(table.locator("thead th")).toHaveText(["Feature", "Hosted"]);
  await expect(table.getByRole("row", { name: /Read and change the code/ })).toContainText("Self-hosted only");
  await switcher.getByRole("tab", { name: "Self-hosted" }).click();
  await expect(page).toHaveURL(/\?view=self-hosted$/);
  await expect(table.locator("thead th")).toHaveText(["Feature", "Community", "Business"]);
  await expect(table.getByRole("row", { name: /We run it for you/ })).toContainText("Cloud only");
  await page.reload();
  await expect(switcher.getByRole("tab", { name: "Self-hosted" })).toHaveAttribute("aria-selected", "true");
  await expect(table.locator("thead th")).toHaveText(["Feature", "Community", "Business"]);
  await switcher.getByRole("tab", { name: "Self-hosted" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(switcher.getByRole("tab", { name: "Cloud" })).toBeFocused();
  await expect(page).toHaveURL(/\/pricing$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
