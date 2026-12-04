import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The site is held to WCAG 2.2 AA (Chowderr, 2026-12-02: "The site needs to be fully accessible").
// axe checks every page on desktop and phone, after scrolling so revealed sections are checked too.
const PAGES = ["/", "/features", "/how-it-works", "/ai-apps", "/install", "/pricing", "/about", "/use-cases", "/use-cases/creators", "/use-cases/agencies", "/use-cases/podcasts", "/use-cases/music", "/use-cases/coaches", "/use-cases/webinars", "/use-cases/local-ai", "/academy", "/talks/summit", "/talks/kinn", "/beta", "/support", "/licence", "/privacy", "/terms", "/docs", "/docs/self-hosting/install", "/docs/self-hosting/install-server", "/docs/self-hosting/install-with-ai", "/docs/self-hosting/requirements", "/docs/webhooks", "/docs/ai-apps", "/docs/self-hosting/updating", "/docs/self-hosting/uninstall", "/docs/self-hosting/help", "/docs/editions", "/docs/quickstart", "/docs/find-your-way", "/docs/inbox", "/docs/library", "/docs/uploading", "/docs/files", "/docs/creators", "/docs/get-help", "/docs/automations", "/docs/triggers", "/docs/runs", "/docs/steps-and-jobs", "/docs/agent", "/docs/brand-kits", "/docs/style-setup", "/docs/effects", "/docs/captions", "/docs/motion", "/docs/b-roll", "/docs/projects", "/docs/calendar", "/docs/review", "/docs/clients", "/docs/translations", "/docs/chat-apps", "/docs/meeting-recordings", "/docs/dropbox", "/docs/account", "/docs/notifications", "/docs/members"];

for (const path of PAGES) {
  test(`${path} has no WCAG 2.2 AA issues`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    // Scroll from the test, not with timers inside the page: a page-side setTimeout loop
    // hung for 30s on /privacy (phone) in CI on 2026-12-04 while passing locally in 3s.
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 600) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(30);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    // sections fade in as they are reached; check them once they have arrived
    await page.waitForTimeout(1500);
    // A talk is Chowderr's own HTML, kept byte for byte (2026-12-02), so axe checks the site around it, not inside it.
    const axe = new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]);
    if (path.startsWith("/talks/")) axe.exclude(".talk-frame");
    const { violations } = await axe.analyze();
    const found = violations.map((v) => `${v.id}: ${v.nodes.length}x ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    expect(found).toEqual([]);
  });
}
