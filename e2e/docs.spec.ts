import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { DOC_PATHS } from "../src/lib/docs";

/** A docs address's MDX file: the using pages sit in the (using) folder group, which adds nothing to the address. */
const file = (path: string) =>
  path.startsWith("/docs/self-hosting")
    ? `content/docs/self-hosting/${path.replace(/^\/docs\/self-hosting\/?/, "") || "index"}.mdx`
    : `content/docs/(using)/${path.replace(/^\/docs\/?/, "") || "index"}.mdx`;

/** Each guide's title and address in the sidebar's order, from the MDX files themselves. */
const guide = (path: string) => ({ path, title: /^title: (.+)$/m.exec(readFileSync(file(path), "utf8"))![1] });
const USING = DOC_PATHS.filter((p) => p !== "/docs" && !p.startsWith("/docs/self-hosting")).map(guide);
const SELF_HOSTING = DOC_PATHS.filter((p) => p.startsWith("/docs/self-hosting/")).map(guide);

// The docs run on Fumadocs: two sections with their own sidebar tabs, search, and an outline of the page.

test("every docs page has its title, Fumadocs' last-updated line and its own canonical address", async ({ page }) => {
  for (const path of DOC_PATHS) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }), path).toBeVisible();
    await expect(page.locator("#nd-page").getByText(/^Last updated on .+\d{4}/), path).toBeVisible();
    await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute("href", new RegExp(`${path}$`));
    // the docs have their own outline, so the site's timeline bar stays off them
    await expect(page.getByTestId("timeline"), path).toHaveCount(0);
  }
});

test("cloud and self-hosting are separate sidebar tabs, each listing only its own guides", async ({ page }, info) => {
  test.skip(info.project.name === "phone", "the sidebar is a drawer on a phone");
  const sidebarTitles = async () => (await page.locator("#nd-sidebar a").allInnerTexts()).map((t) => t.trim());
  await page.goto("/docs");
  let links = await sidebarTitles();
  expect(links.filter((t) => USING.some((g) => g.title === t))).toEqual(USING.map((g) => g.title));
  expect(links.filter((t) => SELF_HOSTING.some((g) => g.title === t))).toEqual([]);

  await page.locator("#nd-sidebar").getByRole("button", { name: "Cloud" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Self-hosting" }).click();
  await expect(page).toHaveURL(/\/docs\/self-hosting$/);
  links = await sidebarTitles();
  expect(links.filter((t) => SELF_HOSTING.some((g) => g.title === t))).toEqual(SELF_HOSTING.map((g) => g.title));
  expect(links.filter((t) => USING.some((g) => g.title === t))).toEqual([]);

  await page.locator("#nd-sidebar").getByRole("link", { name: "Uninstalling" }).click();
  await expect(page).toHaveURL(/\/docs\/self-hosting\/uninstall$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Uninstalling");
});

test("each section's home shows its guides as Fumadocs cards, in the sidebar's order", async ({ page }) => {
  const cards = () =>
    page.locator('#nd-page .prose a[data-card="true"]').evaluateAll((as) => as.map((a) => [a.querySelector("h3")?.textContent, a.getAttribute("href")]));
  await page.goto("/docs");
  expect(await cards()).toEqual([...USING.map((g) => [g.title, g.path]), ["Self-hosting", "/docs/self-hosting"]]);
  await page.goto("/docs/self-hosting");
  expect(await cards()).toEqual(SELF_HOSTING.map((g) => [g.title, g.path]));
});

test("every card on each section's home has an icon, and the home's outline lists Help once", async ({ page }) => {
  for (const path of ["/docs", "/docs/self-hosting"]) {
    await page.goto(path);
    const cards = page.locator('#nd-page .prose a[data-card="true"]');
    const withoutIcon = await cards.evaluateAll((as) => as.filter((a) => !a.querySelector("svg")).map((a) => a.querySelector("h3")?.textContent));
    expect(withoutIcon, path).toEqual([]);
  }
  await page.goto("/docs");
  await expect(page.locator(`#nd-page h2[id="help"], #nd-page h2[id^="help-"]`)).toHaveCount(1);
});

/** Guides that show a screenshot of the app, and the picture each one shows. */
const SCREENSHOTS: [string, string][] = [
  ["/docs/quickstart", "new-automation"],
  ["/docs/automations", "automations"],
  ["/docs/runs", "runs"],
  ["/docs/library", "library"],
  ["/docs/files", "files"],
  ["/docs/agent", "agent"],
  ["/docs/steps-and-jobs", "steps"],
  ["/docs/style-setup", "style-setup"],
  ["/docs/effects", "effects"],
  ["/docs/captions", "captions"],
  ["/docs/motion", "motion"],
  ["/docs/b-roll", "b-roll"],
  ["/docs/calendar", "calendar"],
  ["/docs/get-help", "get-help"],
  ["/docs/chat-apps", "integrations"],
  ["/docs/notifications", "notifications"],
  ["/docs/meeting-recordings", "microsoft-365"],
];

test("guides show a loaded screenshot of the app with alt text, and it opens larger when chosen", async ({ page }) => {
  for (const [path, name] of SCREENSHOTS) {
    await page.goto(path);
    const img = page.locator(`#nd-page img[src*="%2F${name}."]`).first();
    await img.scrollIntoViewIfNeeded();
    await expect(img, path).toBeVisible();
    expect((await img.getAttribute("alt"))?.length ?? 0, path).toBeGreaterThan(20);
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), { message: path }).toBeGreaterThan(0);
    const box = await img.boundingBox();
    expect(box!.x + box!.width, path).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  await page.goto("/docs/runs");
  await page.locator('#nd-page img[alt^="The Runs page"]').click();
  await expect(page.locator("[data-rmiz-modal-overlay='visible'], dialog[open]").first()).toBeVisible();
});

test("the old self-hosting addresses redirect to their new place", async ({ request }) => {
  for (const page of ["install", "help.md"]) {
    const res = await request.get(`/docs/${page}`, { maxRedirects: 0 });
    expect(res.status(), page).toBe(308);
    expect(res.headers().location, page).toBe(`/docs/self-hosting/${page}`);
  }
});

test("search finds a guide", async ({ request }) => {
  const res = await request.get("/api/search?query=uninstall");
  expect(res.ok()).toBe(true);
  const hits = (await res.json()) as { url: string }[];
  expect(hits.some((h) => h.url.startsWith("/docs/self-hosting/uninstall"))).toBe(true);
});

test("search results hold the docs' words, never a component's tag", async ({ request }) => {
  for (const query of ["webhook", "callback", "token", "install"]) {
    const res = await request.get(`/api/search?query=${query}`);
    expect(res.ok()).toBe(true);
    const hits = (await res.json()) as { url: string; content: string }[];
    expect(hits.length, query).toBeGreaterThan(0);
    for (const hit of hits) expect(hit.content, query).not.toMatch(/<\/?[A-Z][A-Za-z]*[\s/>]|<include>/);
  }
});

test("the AI apps doc gives the one address and lists every tool", async ({ page }) => {
  await page.goto("/docs/ai-apps");
  await expect(page.locator("#nd-page")).toContainText("https://mcp.takewon.com/mcp");
  await expect(page.locator("#nd-page table tbody tr")).toHaveCount(26);
  for (const tool of ["Write a storyboard", "Make the storyboard's video", "Draw a carousel", "Ask takewon support"]) await expect(page.locator("#nd-page")).toContainText(tool);
  await expect(page.getByRole("link", { name: "Settings, Integrations, AI Apps" })).toHaveAttribute("href", "https://app.takewon.com/settings/integrations?tab=ai-apps");
});

test("the requirements table gives the computer minimum", async ({ page }) => {
  await page.goto("/docs/self-hosting/requirements");
  const rows = await page.locator("#nd-page table").first().locator("tbody tr").evaluateAll((trs) => trs.map((tr) => [...tr.querySelectorAll("td")].map((td) => td.textContent)));
  expect(rows).toEqual([
    ["Processor", "4 cores", "8 cores"],
    ["Memory", "8 GB", "16 GB or more"],
    ["Disk", "60 GB SSD free", "100 GB SSD or more"],
  ]);
});

test("the AI install page has a copy button for each prompt", async ({ page }) => {
  await page.goto("/docs/self-hosting/install-with-ai");
  for (const title of ["Prompt for your computer", "Prompt for a server"]) {
    await expect(page.locator("figure", { hasText: title }).getByRole("button")).toBeVisible();
  }
});

test("docs pages never scroll sideways", async ({ page }) => {
  for (const path of DOC_PATHS) {
    await page.goto(path);
    const { doc, vw } = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, vw: window.innerWidth }));
    expect(doc, path).toBeLessThanOrEqual(vw);
  }
});

test("the docs are Fumadocs' own pages: none of the site's header or styles, and back again", async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Docs", exact: true }).click();
  await expect(page).toHaveURL(/\/docs$/);
  await expect(page.locator("#nd-page")).toBeVisible();
  await expect(page.locator(".nav-in")).toHaveCount(0);
  // the site's stylesheet is not on the page: its h1 is far larger than Fumadocs' 1.75rem
  expect(await page.evaluate(() => getComputedStyle(document.querySelector("h1")!).fontSize)).toBe("28px");
  // the takewon logo in Fumadocs' nav goes home
  await page.getByRole("link", { name: "takewon", exact: true }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".nav-in")).toBeVisible();
  await expect(page.locator("#nd-page")).toHaveCount(0);
});

test("an address that matches nothing gets the site's 404, in the docs too", async ({ page }) => {
  for (const path of ["/no-such-page", "/docs/no-such-page"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("That page isn’t here.");
  }
});

test("a docs page has one main landmark", async ({ page }) => {
  await page.goto("/docs/self-hosting/install");
  await expect(page.getByRole("main")).toHaveCount(1);
});

// Fumadocs' AI page actions: every page as Markdown, an index of them at /llms.txt, all of them at /llms-full.txt
test("/llms.txt lists every docs page as Markdown, and each one serves", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.ok()).toBe(true);
  const index = await res.text();
  for (const path of DOC_PATHS) {
    const md = `${path}.md`;
    expect(index, md).toContain(`(${md})`);
    const page = await request.get(md);
    expect(page.status(), md).toBe(200);
    expect(await page.text(), md).toMatch(/^# \S/);
  }
});

test("the Markdown holds the docs' prompts and tables, never the names of their blocks", async ({ request }) => {
  const full = await (await request.get("/llms-full.txt")).text();
  // no block of our own left as a bare tag (Fumadocs' cards stay as <Card title href> with their text)
  expect(full).not.toMatch(/<[A-Z]\w*[^>]*\/>/);
  expect(full).not.toContain("<include>");
  const ai = await (await request.get("/docs/self-hosting/install-with-ai.md")).text();
  expect(ai).toContain('```text title="Prompt for your computer"');
  expect(ai).toContain("Install takewon on this computer.");
  expect(ai).toContain("[Getting help](/docs/self-hosting/help)");
  const req = await (await request.get("/docs/self-hosting/requirements.md")).text();
  expect(req).toMatch(/\| Processor +\| 4 cores/);
});

test("every docs page has Copy Markdown and the AI chat links", async ({ page, context }, info) => {
  for (const path of DOC_PATHS) {
    await page.goto(path);
    await expect(page.getByRole("button", { name: "Copy Markdown" }), path).toBeVisible();
    await expect(page.getByRole("button", { name: "Open", exact: true }), path).toBeVisible();
  }
  await page.goto("/docs/self-hosting/install-with-ai");
  const copy = page.getByRole("button", { name: "Copy Markdown" });
  if (info.project.name !== "phone") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await copy.click();
    await expect(page.getByRole("button", { name: "Copied Markdown" })).toBeVisible();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toContain("Install takewon on this computer.");
  }
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await expect(page.getByRole("link", { name: /Open in ChatGPT/ })).toHaveAttribute("href", /chatgpt\.com/);
  await expect(page.getByRole("link", { name: /Open in Claude/ })).toHaveAttribute("href", /claude\.ai/);
  await expect(page.getByRole("link", { name: /View as Markdown/ })).toHaveAttribute("href", "/docs/self-hosting/install-with-ai.md");
});

test("the Zoom guide sends people to the Zoom page under Integrations and says recordings land in the Library", async ({ page }) => {
  await page.goto("/docs/zoom");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bring in Zoom recordings");
  const links = page.locator("#nd-page").getByRole("link", { name: "Settings, Integrations, Zoom" });
  await expect(links).toHaveCount(2);
  for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
    expect(href).toMatch(/\/settings\/integrations\/zoom$/);
  const body = page.locator("#nd-page");
  await expect(body).toContainText("Past Recordings");
  await expect(body).toContainText("Library");
  await expect(body).not.toContainText("Uploads");
  // the whole-account Zoom app is not offered on the hosted app
  await expect(body).not.toContainText(/whole Zoom account/i);
});

for (const app of [
  { slug: "slack", name: "Slack", title: "Use takewon in Slack", links: 2 },
  { slug: "discord", name: "Discord", title: "Use takewon in Discord", links: 2 },
  { slug: "telegram", name: "Telegram", title: "Use takewon in Telegram", links: 2 },
]) {
  test(`the ${app.name} guide sends people to its page under Integrations and says the agent can be wrong`, async ({ page }) => {
    await page.goto(`/docs/${app.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(app.title);
    const links = page.locator("#nd-page").getByRole("link", { name: `Settings, Integrations, ${app.name}` });
    await expect(links).toHaveCount(app.links);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
      expect(href).toMatch(new RegExp(`/settings/integrations/${app.slug}$`));
    const body = page.locator("#nd-page");
    await expect(body).toContainText("can be wrong");
    await expect(body.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");
  });
}
