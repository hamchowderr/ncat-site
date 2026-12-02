import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Chowderr 2026-12-02: the menu works like n8n's; Use cases is a group in the menu with pages under it
test("the Use cases menu opens its cards and a card opens that group on the homepage", async ({ page, isMobile }) => {
  await page.goto("/pricing");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    const phone = page.locator("#mnav");
    await phone.getByRole("button", { name: "Use cases" }).click();
    await phone.getByRole("link", { name: /Podcast Teams/ }).click();
  } else {
    const uses = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Use cases" });
    await uses.hover();
    const cards = page.getByRole("list", { name: "Use cases" });
    await expect(cards).toBeVisible();
    await expect(cards.getByRole("link")).toHaveCount(7);
    await cards.getByRole("link", { name: /Podcast Teams/ }).click();
  }
  await expect(page).toHaveURL(/\/#use-cases-podcasts$/);
  if (isMobile) await expect(page.locator("#use-cases-podcasts h3")).toBeInViewport();
  else {
    await expect(page.getByRole("tab", { name: "Podcast Teams" })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#use-cases")).toBeInViewport();
  }
});

test("the menu panels work from the keyboard and pass the accessibility check", async ({ page, isMobile }) => {
  test.skip(isMobile, "the phone menu has its own test");
  await page.goto("/");
  const product = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Product" });
  await product.focus();
  await page.keyboard.press("Enter");
  await expect(product).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("list", { name: "Product" })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include("header").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(product).toHaveAttribute("aria-expanded", "false");
  await expect(product).toBeFocused();
  // moving the mouse away closes a panel opened by hovering
  await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Resources" }).hover();
  await expect(page.getByRole("list", { name: "Resources" })).toBeVisible();
  await page.mouse.move(700, 800);
  await expect(page.getByRole("list", { name: "Resources" })).toBeHidden();
});

test("the phone menu never scrolls sideways and each section opens in place", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const phone = page.locator("#mnav");
  for (const g of ["Product", "Use cases", "Resources"]) {
    const b = phone.getByRole("button", { name: g });
    await b.click();
    await expect(b).toHaveAttribute("aria-expanded", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  }
  const { violations } = await new AxeBuilder({ page }).include("header").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});
