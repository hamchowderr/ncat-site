import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { DOC_GROUPS, DOC_PATHS } from "../src/lib/docs";

// The docs run on Fumadocs: a sidebar of every guide, search, and an outline of the page.

test("every docs page has its title, a last-updated date and its own canonical address", async ({ page }) => {
  for (const path of DOC_PATHS) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }), path).toBeVisible();
    await expect(page.locator(".doc-updated time"), path).toHaveAttribute("datetime", /^\d{4}-\d{2}-\d{2}$/);
    await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute("href", new RegExp(`${path}$`));
    // the docs have their own outline, so the site's timeline bar stays off them
    await expect(page.getByTestId("timeline"), path).toHaveCount(0);
  }
});

test("the sidebar lists every guide in the index's order, and opens one", async ({ page }, info) => {
  test.skip(info.project.name === "phone", "the sidebar is a drawer on a phone");
  await page.goto("/docs");
  const sidebar = page.locator("#nd-sidebar");
  const titles = DOC_GROUPS.flatMap((g) => g.docs.map((d) => d.title));
  const links = await sidebar.locator("a").allInnerTexts();
  expect(links.map((t) => t.trim()).filter((t) => titles.includes(t))).toEqual(titles);
  await sidebar.getByRole("link", { name: "Uninstalling" }).click();
  await expect(page).toHaveURL(/\/docs\/uninstall$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Uninstalling");
});

test("the docs index links every guide", async ({ page }) => {
  await page.goto("/docs");
  const listed = await page.locator(".doc-list a").evaluateAll((as) => as.map((a) => [a.textContent, a.getAttribute("href")]));
  expect(listed).toEqual(DOC_GROUPS.flatMap((g) => g.docs).map((d) => [d.title, d.path]));
});

test("search finds a guide", async ({ request }) => {
  const res = await request.get("/api/search?query=uninstall");
  expect(res.ok()).toBe(true);
  const hits = (await res.json()) as { url: string }[];
  expect(hits.some((h) => h.url.startsWith("/docs/uninstall"))).toBe(true);
});

test("search results hold the docs' words, never the names of their blocks", async ({ request }) => {
  const blocks = [...new Set([...readFileSync("content/docs/webhooks.mdx", "utf8").matchAll(/<([A-Z]\w+)/g)].map((m) => m[1].toLowerCase()))];
  expect(blocks.length).toBeGreaterThan(0);
  for (const query of ["webhook", "callback", "token"]) {
    const res = await request.get(`/api/search?query=${query}`);
    expect(res.ok()).toBe(true);
    const hits = (await res.json()) as { url: string; content: string }[];
    expect(hits.length, query).toBeGreaterThan(0);
    for (const hit of hits) for (const name of blocks) expect(hit.content.toLowerCase(), query).not.toContain(name);
  }
});

test("the AI apps doc gives the one address and lists every tool", async ({ page }) => {
  await page.goto("/docs/ai-apps");
  await expect(page.locator("#nd-page")).toContainText("https://mcp.takewon.com/mcp");
  await expect(page.locator(".doc-table tbody tr")).toHaveCount(26);
  for (const tool of ["Write a storyboard", "Make the storyboard's video", "Draw a carousel", "Ask takewon support"]) await expect(page.locator("#nd-page")).toContainText(tool);
  await expect(page.getByRole("link", { name: "Settings, Integrations, AI Apps" })).toHaveAttribute("href", "https://app.takewon.com/settings/integrations?tab=ai-apps");
});

test("the requirements table gives the computer minimum", async ({ page }) => {
  await page.goto("/docs/requirements");
  const rows = await page.getByRole("table", { name: "The computer it needs" }).locator("tbody tr").evaluateAll((trs) => trs.map((tr) => [...tr.querySelectorAll("td")].map((td) => td.textContent)));
  expect(rows).toEqual([
    ["Processor", "4 cores", "8 cores"],
    ["Memory", "8 GB", "16 GB or more"],
    ["Disk", "60 GB SSD free", "100 GB SSD or more"],
  ]);
});

test("the AI install page has a copy button for each prompt", async ({ page }) => {
  await page.goto("/docs/install-with-ai");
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
  await page.goto("/docs/install");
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
  expect(full).not.toMatch(/<[A-Z]\w+/);
  const ai = await (await request.get("/docs/install-with-ai.md")).text();
  expect(ai).toContain('```text title="Prompt for your computer"');
  expect(ai).toContain("Install takewon on this computer.");
  expect(ai).toContain("[Getting help](/docs/help)");
  const req = await (await request.get("/docs/requirements.md")).text();
  expect(req).toMatch(/\| Processor +\| 4 cores/);
});

test("every docs page has Copy Markdown and the AI chat links", async ({ page, context }, info) => {
  for (const path of DOC_PATHS) {
    await page.goto(path);
    await expect(page.getByRole("button", { name: "Copy Markdown" }), path).toBeVisible();
    await expect(page.getByRole("button", { name: "Open", exact: true }), path).toBeVisible();
  }
  await page.goto("/docs/install-with-ai");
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
  await expect(page.getByRole("link", { name: /View as Markdown/ })).toHaveAttribute("href", "/docs/install-with-ai.md");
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
