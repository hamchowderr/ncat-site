import { expect, test, type Page } from "@playwright/test";
import { DOC_PATHS } from "../src/lib/docs";

/** Picks an option of a tab row: the tab itself on wide screens, its dot in the phone stepper on phones. */
async function pickTab(page: Page, isMobile: boolean, name: string) {
  if (!isMobile) return page.getByRole("tab", { name }).click();
  const dot = page.getByRole("button", { name: new RegExp(`^${name} \\(\\d+ of \\d+\\)$`) });
  await dot.scrollIntoViewIfNeeded();
  await dot.click();
}

const pages = [
  { path: "/", h1: "Your content, social media ready." },
  { path: "/pricing", h1: "Read the code. Run it on your own computer." },
  { path: "/about", h1: "Built for everyone who hit the same wall." },
];

/** On a phone the feature tiles are folded rows; open them all so every recording can be measured. */
async function openFolds(page: import("@playwright/test").Page) {
  await page.locator(".fold:not([data-open]) .fold-head").evaluateAll((bs) => bs.forEach((b) => (b as HTMLButtonElement).click()));
  await expect(page.locator(".fold:not([data-open])")).toHaveCount(0);
}

for (const { path, h1 } of pages) {
  test(`${path} renders without errors or sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(h1);
    await expect(page.locator(".early-cta a")).toBeVisible();
    // the site names takewon only: no company or personal site (Chowderr, 2026-11-21)
    const html = await page.content();
    expect(html).not.toMatch(/Otaku Solutions|otakusolutions\.io|chowderr\.dev/i);
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    expect(errors).toEqual([]);
  });
}

// The licence summary, linked from the footer, with the code on GitHub.
test("the licence page answers the licence questions and links to the code", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Licence" }).click();
  await expect(page).toHaveURL(/\/licence$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Licence");
  await expect(page.getByRole("heading", { name: "Is takewon open source?" })).toBeVisible();
  await expect(page.locator(".doc-lead").getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/hamchowderr/takewon");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("pricing offers the free Community edition with the code on GitHub", async ({ page }) => {
  await page.goto("/pricing");
  const card = page.locator(".pt-ed").first();
  await expect(card.getByRole("heading", { level: 2 })).toHaveText("Community");
  await expect(card).toBeVisible();
  await expect(card.getByRole("link", { name: "Get the Code on GitHub" })).toHaveAttribute("href", "https://github.com/hamchowderr/takewon");
});

test("every internal link points at a real page or section", async ({ page, request }) => {
  for (const path of ["/", "/pricing", "/about"]) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
    for (const href of new Set(hrefs)) {
      if (/^(https?|mailto):/.test(href)) continue;
      const [p, hash] = href.split("#");
      if (p) expect((await request.get(p)).status(), href).toBe(200);
      if (hash) {
        await page.goto(p || path);
        // A talk is shown in a frame; its sections live in the talk's own page.
        const scope = (p ?? "").startsWith("/talks/") ? page.frameLocator("iframe.talk-frame") : page;
        expect(await scope.locator(`#${hash}`).count(), href).toBeGreaterThan(0);
      }
    }
  }
});

test("share image, icon, sitemap and robots are served", async ({ page, request }) => {
  await page.goto("/");
  const share = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!).pathname;
  for (const url of [share, "/icon.svg", "/sitemap.xml", "/robots.txt"]) expect((await request.get(url)).status(), url).toBe(200);
  const map = await (await request.get("/sitemap.xml")).text();
  expect(map).toContain("/pricing");
  expect(map).toContain("/about");
});

test("unknown pages show the not-found page", async ({ page }) => {
  const res = await page.goto("/nope");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "That page isn’t here." })).toBeVisible();
});

test("navigation reaches pricing and back home", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.locator("#mnav").getByRole("link", { name: "Pricing" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  } else {
    await expect(page.locator("#mnav")).toBeHidden();
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Pricing" }).click();
  }
  await expect(page).toHaveURL(/\/pricing$/);
  await page.locator("header .brand").click();
  await expect(page).toHaveURL(/\/$/);
});

/** Answers the required questions on the first three steps. */
async function answerFirstSteps(form: import("@playwright/test").Locator) {
  await form.getByLabel("Your name").fill("Ava Reyes");
  await form.getByLabel("Email").fill("ava@studio.co");
  const next = () => form.getByRole("button", { name: "Next" }).click();
  await next();
  await form.getByLabel("Editing agency", { exact: true }).check();
  await next();
  await form.getByLabel("2 to 5", { exact: true }).check();
  await next();
  await form.getByLabel("Podcasts", { exact: true }).check();
  await next();
  await next();
  await form.getByLabel("5 to 20 hours", { exact: true }).check();
  await next();
}

test("early-access form checks each step, then sends", async ({ page }) => {
  await page.goto("/pricing");
  await page.locator(".early-cta").getByRole("link", { name: "Join the Beta" }).click();
  const form = page.locator("[role=dialog] form");
  await form.getByRole("button", { name: "Next" }).click();
  await expect(form.getByText("Add your name.")).toBeVisible();
  await expect(form.getByRole("heading", { name: /About you/ })).toBeVisible();
  let sent: Record<string, unknown> = {};
  await page.route("**/api/early-access", async (r) => {
    sent = r.request().postDataJSON();
    await r.fulfill({ json: { ok: true } });
  });
  await answerFirstSteps(form);
  await expect(form.getByRole("heading", { name: /Last thing/ })).toBeVisible();
  // Chowderr 2026-11-26: nothing is switched on from the answers, so no jobs question
  await expect(form.getByText(/Which jobs should run/)).toHaveCount(0);
  // Chowderr 2026-11-27: nor where it would run or which editor they finish in
  await expect(form.getByText(/Where would it run|Where do you finish videos/)).toHaveCount(0);
  await form.getByLabel("The KINN", { exact: true }).check();
  await form.getByRole("button", { name: "Join the Beta" }).click();
  await expect(page.getByRole("status")).toContainText("You’re on the beta list");
  expect(sent).toMatchObject({ role: "agency", teamSize: "2-5", content: ["podcasts"], source: "kinn" });
  expect(sent.hosting).toBe("");
});

test("tapping an answer in the closing steps opens the form with it picked", async ({ page }) => {
  await page.goto("/pricing");
  await page.locator(".early-steps").getByRole("button", { name: "Livestreams" }).click();
  const form = page.locator("[role=dialog] form");
  await expect(form.getByRole("heading", { name: /About you/ })).toBeVisible();
  let sent: Record<string, unknown> = {};
  await page.route("**/api/early-access", async (r) => {
    sent = r.request().postDataJSON();
    await r.fulfill({ json: { ok: true } });
  });
  await answerFirstSteps(form);
  await form.getByRole("button", { name: "Join the Beta" }).click();
  await expect(page.getByRole("status")).toContainText("You’re on the beta list");
  expect(sent.content).toEqual(expect.arrayContaining(["streams", "podcasts"]));
});

test("the closing steps fill in one after another once they are in view", async ({ page }) => {
  await page.goto("/pricing");
  const steps = page.locator(".early-steps");
  await steps.evaluate((e) => e.scrollIntoView({ block: "center" }));
  await expect(steps).toHaveClass(/is-in/);
  await expect(page.locator(".early-step.is-done")).toHaveCount(1, { timeout: 5000 });
  await expect(page.locator(".early-step").first().locator(".fill").first()).toHaveText("Ava Reyes");
  await expect(page.locator(".early-step.is-done")).toHaveCount(3, { timeout: 8000 });
  await expect(page.locator(".early-answer.is-picked")).toHaveCount(2);
  // the picked answers stay real buttons that open the form
  await page.locator(".early-answer.is-picked").first().click();
  await expect(page.locator("[role=dialog] form")).toBeVisible();
});

test("each row around the clip comes in as you reach it: its panel opens, the recording slides in, then the words", async ({ page, isMobile }) => {
  test.skip(isMobile, "on a phone the rows are folds");
  await page.goto("/");
  const rows = page.locator("#around .tile-row");
  await expect(rows).toHaveCount(11);
  const last = rows.last();
  await expect(last).not.toHaveClass(/is-in/);
  await expect(last.locator(".tile-stage")).toHaveCSS("opacity", "0");
  await last.evaluate((e) => {
    document.documentElement.style.scrollBehavior = "auto";
    e.scrollIntoView({ block: "center" });
  });
  await expect(last).toHaveClass(/is-in/);
  await expect(last.locator(".tile-stage")).toHaveCSS("opacity", "1");
  await expect(last.locator(".tile-body")).toHaveCSS("opacity", "1");
  await expect.poll(() => last.locator(".shot").evaluate((e) => getComputedStyle(e).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  // and neighbouring rows sit on different tones
  const tones = await rows.evaluateAll((els) => els.map((e) => getComputedStyle(e.querySelector(".tile-stage")!).backgroundColor));
  for (let i = 1; i < tones.length; i++) expect(tones[i]).not.toBe(tones[i - 1]);
});

test("the hero plays real dashboard recordings", async ({ page, request, isMobile }) => {
  await page.goto("/");
  const video = page.locator(".stage video");
  await expect(video).toHaveAttribute("src", "/media/live-run.mp4");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState)).toBeGreaterThan(1);
  await pickTab(page, isMobile, "Or Build Your Own");
  await expect(video).toHaveAttribute("src", "/media/agent-builds.mp4");
  for (const f of ["agent-builds", "live-run", "review", "outputs"]) {
    expect((await request.get(`/media/${f}.mp4`)).status(), f).toBe(200);
    expect((await request.get(`/media/${f}.jpg`)).status(), f).toBe(200);
  }
});

test("every logo and picture loads", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await openFolds(page);
  for (const img of await page.locator("img").all()) {
    // scrolled by hand: the clips riding the factory line never stop moving, so Playwright's wait-for-still would time out
    await img.evaluate((i) => i.scrollIntoView({ block: "center" }));
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0), { message: await img.getAttribute("src") ?? "" }).toBe(true);
  }
});

test("every feature is a dashboard recording, shown whole, the whole app window uncropped, all the same shape", async ({ page, request, isMobile }) => {
  await page.goto("/");
  if (isMobile) await openFolds(page);
  // on desktop the stack replaces the plain rows once it has loaded; measure the final ones
  if (!isMobile) await expect(page.locator("#features .scroll-stack")).toHaveCount(1);
  const shots = page.locator("#features .shot video");
  await expect(shots).toHaveCount(4);
  const ratios: number[] = [];
  for (const img of await shots.all()) {
    await img.scrollIntoViewIfNeeded();
    const box = (await img.boundingBox())!;
    ratios.push(box.width / box.height);
    const frame = (await img.locator("..").boundingBox())!;
    // the recording sits centred on its surface, with the same space on each side
    const left = box.x - frame.x;
    const right = frame.x + frame.width - (box.x + box.width);
    expect(Math.abs(left - right)).toBeLessThanOrEqual(1.5);
    // no grey mat or padding around it: the recording is the surface
    expect(Math.abs(box.width - frame.width)).toBeLessThanOrEqual(1.5);
    expect(await img.locator("..").evaluate((f) => getComputedStyle(f).backgroundColor)).toBe("rgba(0, 0, 0, 0)");
    // its rounded corners are cut with a clip-path, so no dark hairline shows round it while the story cards tilt
    expect(await img.evaluate((v) => getComputedStyle(v).clipPath)).toMatch(/^inset\(.*round/);
    // and is a recording made to be read at this size
    await expect.poll(() => img.evaluate((v: HTMLVideoElement) => [v.videoWidth, v.videoHeight])).toEqual([1600, 1000]);
  }
  for (const r of ratios) expect(Math.abs(r - 16 / 10)).toBeLessThan(0.02);
  // never cropped, on any screen
  for (const v of await shots.all()) expect(await v.evaluate((x) => getComputedStyle(x).objectFit)).not.toBe("cover");
  for (const v of await shots.all()) {
    for (const attr of ["src", "poster"]) {
      const url = (await v.getAttribute(attr))!;
      expect((await request.get(url)).status(), url).toBe(200);
    }
    await expect(v).toHaveAttribute("aria-label", /^Screen recording: /);
  }
});

test("each feature recording takes most of its row, alternating sides, so its text is readable", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await openFolds(page);
  for (const id of ["#features .tiles", "#around .tiles"]) {
    const tiles = page.locator(`${id} .tile`);
    const n = await tiles.count();
    if (!n) continue;
    const sides: string[] = [];
    for (let i = 0; i < n; i++) {
      const tile = tiles.nth(i);
      await tile.scrollIntoViewIfNeeded();
      const t = (await tile.boundingBox())!;
      const v = (await tile.locator(".shot video").boundingBox())!;
      if (isMobile) {
        expect(v.width / t.width).toBeGreaterThan(0.85);
      } else {
        expect(v.width / t.width, `${id} tile ${i}`).toBeGreaterThan(0.55);
        sides.push(v.x - t.x < t.width / 4 ? "left" : "right");
      }
    }
    if (!isMobile) for (let i = 1; i < sides.length; i++) expect(sides[i]).not.toBe(sides[i - 1]);
  }
});

test("a feature recording plays while it is on screen and pauses when scrolled away", async ({ page, isMobile }) => {
  await page.goto("/");
  // on wide screens the features swap to the scroll stack once the page is live
  if (!isMobile) await expect(page.locator("#features .scroll-stack")).toHaveCount(1);
  const v = page.locator("#review .shot video");
  await v.scrollIntoViewIfNeeded();
  await expect.poll(() => v.evaluate((x: HTMLVideoElement) => !x.paused && x.currentTime > 0), { timeout: 15_000 }).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(() => v.evaluate((x: HTMLVideoElement) => x.paused)).toBe(true);
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("feature recordings stay still and offer controls instead", async ({ page }) => {
    await page.goto("/");
    const v = page.locator("#review .shot video");
    await v.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    expect(await v.evaluate((x: HTMLVideoElement) => x.paused && x.controls)).toBe(true);
  });
});

test("event marks sit on one even row and platform logos are all the same size", async ({ page, isMobile }) => {
  await page.goto("/");
  const venues = await page.locator(".venues li").all();
  const boxes = await Promise.all(venues.map(async (v) => (await v.boundingBox())!));
  if (!isMobile) {
    for (const b of boxes) expect(Math.abs(b.y + b.height / 2 - (boxes[0].y + boxes[0].height / 2))).toBeLessThanOrEqual(1);
    // evenly spread: the middle event sits on the page's centre line and the gaps either side of it are equal
    const vw = page.viewportSize()!.width;
    expect(Math.abs(boxes[1].x + boxes[1].width / 2 - vw / 2)).toBeLessThanOrEqual(2);
    const gapLeft = boxes[1].x - (boxes[0].x + boxes[0].width);
    const gapRight = boxes[2].x - (boxes[1].x + boxes[1].width);
    expect(Math.abs(gapLeft - gapRight)).toBeLessThanOrEqual(2);
    expect(boxes[0].x).toBeGreaterThanOrEqual(0);
  } else {
    // stacked on a phone: every event centred under the heading
    for (const b of boxes) expect(Math.abs(b.x + b.width / 2 - page.viewportSize()!.width / 2)).toBeLessThanOrEqual(2);
  }
  for (const b of boxes) expect(b.height).toBeLessThanOrEqual(34);
  // each event mark in its own brand colour, not a shared grey
  const fills = await page.locator(".venues .mark").evaluateAll((ms) => ms.map((m) => getComputedStyle(m).fill));
  expect(fills).toEqual(["rgb(217, 119, 87)", "rgb(154, 96, 36)", "rgb(17, 17, 17)"]);
  const logos = await page.locator(".feeds li").locator("svg, img").all();
  expect(logos).toHaveLength(9);
  for (const l of logos) {
    const b = (await l.boundingBox())!;
    expect(Math.round(b.width)).toBe(28);
    expect(Math.round(b.height)).toBe(28);
  }
  for (const li of await page.locator(".feeds li").all()) expect((await li.boundingBox())!.width).toBeLessThanOrEqual(34);
});

test("every platform lives in the shape-changing clip, with no second grid of tiles below it", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".plat-grid")).toHaveCount(0);
  const tabs = page.locator(".shift-tabs [role=tab]");
  await expect(tabs).toHaveCount(8);
  // all eight logos fit in the panel without spilling out
  const panel = (await page.locator(".shift-side").boundingBox())!;
  for (const t of await tabs.all()) {
    const b = (await t.boundingBox())!;
    expect(b.x + b.width).toBeLessThanOrEqual(panel.x + panel.width + 1);
  }
  await page.getByRole("tab", { name: "Apple Podcasts" }).click();
  await expect(page.locator(".shift-formats")).toContainText("Episodes, chapters, transcripts");
  await expect(page.locator(".shift-ratio")).toHaveText("−16 LUFS");
});

test("every tab label fits inside its tab track, with nothing cut off", async ({ page, isMobile }) => {
  // phones show the stepper instead of the tab rows; it has its own test
  test.skip(isMobile);
  await page.goto("/");
  for (const track of [page.locator(".stage-tabs"), page.locator(".seg")]) {
    await track.scrollIntoViewIfNeeded();
    expect(await track.evaluate((t) => t.scrollWidth - t.clientWidth)).toBe(0);
    const box = (await track.boundingBox())!;
    for (const tab of await track.getByRole("tab").all()) {
      const b = (await tab.boundingBox())!;
      expect(b.x).toBeGreaterThanOrEqual(box.x - 0.5);
      expect(b.x + b.width).toBeLessThanOrEqual(box.x + box.width + 0.5);
      expect(await tab.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
    }
  }
});

test("use-case tabs switch panels", async ({ page, isMobile }) => {
  // phones show every case as a stacked card instead of tabs; phone.spec.ts checks those
  test.skip(isMobile);
  await page.goto("/");
  // located by CSS so it is found on phones too, where the tab row is hidden behind the stepper
  const tab = page.locator('[role="tab"]', { hasText: "Podcast Teams" });
  await pickTab(page, isMobile, "Podcast Teams");
  await expect(tab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel").filter({ hasText: "The call ends. The episode gets to work." })).toBeVisible();
});

test("each use case shows what goes in and what comes out as styled cards, logos small", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones show the stacked case cards instead");
  await page.goto("/");
  const panel = page.getByRole("tabpanel").filter({ has: page.locator(".case-flow") });
  await panel.scrollIntoViewIfNeeded();
  const input = panel.locator(".case-in");
  // the input is a dark pill, not plain text
  expect(await input.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toMatch(/rgba?\(0, 0, 0, 0\)|transparent/);
  const outs = panel.locator(".case-outs li");
  await expect(outs).toHaveCount(4);
  // let the cards finish sliding in before measuring them
  await page.waitForTimeout(1200);
  const boxes = await Promise.all((await outs.all()).map((o) => o.boundingBox()));
  // two cards per row on wide screens, one per row on phones
  const rows = new Set(boxes.map((b) => Math.round(b!.y)));
  expect(rows.size).toBe(isMobile ? 4 : 2);
  for (const o of await outs.all()) {
    expect(await o.evaluate((el) => getComputedStyle(el).display)).toBe("flex");
    for (const logo of await o.locator(".case-logos svg, .case-logos img").all()) expect((await logo.boundingBox())!.width).toBeLessThanOrEqual(20);
  }
});

test("the FAQ opens and closes", async ({ page }) => {
  await page.goto("/");
  const q = page.getByRole("button", { name: "Do I need n8n?" });
  await expect(page.getByText(/Automations run inside the shell itself/)).toBeHidden();
  await q.click();
  await expect(page.getByText(/Automations run inside the shell itself/)).toBeVisible();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByText(/Automations run inside the shell itself/)).toBeHidden();
});

test("the FAQ is one centred column with no boxes, and the footer fits the page", async ({ page }) => {
  await page.goto("/");
  const list = page.locator("#faq [data-slot=accordion]");
  await list.scrollIntoViewIfNeeded();
  const box = (await list.boundingBox())!;
  const vw = page.viewportSize()!.width;
  expect(Math.abs(box.x + box.width / 2 - vw / 2)).toBeLessThan(4);
  const first = list.locator("[data-slot=accordion-item]").first();
  await expect(first).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  const q = (await first.getByRole("button").boundingBox())!;
  expect(q.height).toBeGreaterThanOrEqual(56);
  const foot = page.locator("footer.foot");
  await expect(foot.locator(".legal")).toHaveCount(0);
  await expect(foot).not.toContainText("demo data");
  await expect(foot.getByRole("link", { name: "takewon on GitHub" })).toBeVisible();
  expect(await page.evaluate(() => document.scrollingElement!.scrollWidth > innerWidth + 1)).toBe(false);
});

test("motion is skipped for people who turn it off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForTimeout(3000);
  await expect(page.locator(".rot-word")).toHaveText("clipped");
  const video = page.locator(".stage video");
  await expect(video).toHaveAttribute("controls", "");
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test("the slogan sits above the headline", async ({ page }) => {
  await page.goto("/");
  const slogan = page.locator(".hero .slogan");
  await expect(slogan).toContainText("automatically");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your content, social media ready.");
  const s = (await slogan.boundingBox())!;
  const h = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
  expect(s.y + s.height).toBeLessThanOrEqual(h.y);
  // one line that fits the screen, even with the longest rotating word
  await expect(slogan.locator(".rot-word")).toHaveText("transcribed", { timeout: 9000 });
  const t = (await slogan.boundingBox())!;
  expect(t.height).toBeLessThan(40);
  expect(t.x + t.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("features stack as cards while you scroll on a wide screen", async ({ page, isMobile }) => {
  test.skip(isMobile, "the stack is for wide screens; phones get plain rows");
  await page.goto("/");
  await expect(page.locator("#features .scroll-stack")).toHaveCount(1);
  await expect(page.locator("#features .story-card")).toHaveCount(4);
  const first = page.locator("#features .story-card").first();
  await page.locator("#features .story-card").nth(1).scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(800);
  // the first card stays pinned near the top while the next one slides over it
  const top = (await first.boundingBox())!.y;
  expect(top).toBeGreaterThan(40);
  expect(top).toBeLessThan(200);
});

test("sections fade in as they come into view", async ({ page }) => {
  await page.goto("/");
  const head = page.locator("#use-cases .sec-head");
  await head.scrollIntoViewIfNeeded();
  await expect.poll(() => head.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.95);
});

test.describe("with reduced motion, nothing waits to appear", () => {
  test.use({ reducedMotion: "reduce" });
  test("features are plain rows and every section is already visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#features .scroll-stack")).toHaveCount(0);
    for (const sel of ["#features .sec-head", "#use-cases .sec-head", ".mid-cta h2"]) {
      const el = page.locator(sel).first();
      expect(await el.evaluate((e) => Number(getComputedStyle(e).opacity)), sel).toBe(1);
    }
  });
});

test("the line under the headline fills in as you scroll", async ({ page, isMobile }) => {
  await page.goto("/");
  // let the page settle: on wide screens the features swap to the scroll stack once it is live
  if (!isMobile) await expect(page.locator("#features .scroll-stack")).toHaveCount(1);
  await expect.poll(() => page.locator(".hero-sub .fw.on").count()).toBeGreaterThan(0);
  const words = page.locator(".hero-sub .fw");
  const total = await words.count();
  const lit = () => page.locator(".hero-sub .fw.on").count();
  const before = await lit();
  expect(before).toBeGreaterThan(0);
  expect(before).toBeLessThan(total / 4);
  await expect(page.locator(".hero-sub .hl.on")).toHaveCount(0);
  await page.evaluate(() => window.scrollTo({ top: 120, behavior: "instant" }));
  await expect.poll(lit).toBeGreaterThan(before);
  await page.evaluate(() => window.scrollTo({ top: 700, behavior: "instant" }));
  await expect.poll(lit).toBe(total);
  await expect(page.locator(".hero-sub .hl.on")).toHaveCount(4);
});

test("social logos rain down beside the headline, never across it, and move when hovered", async ({ page, isMobile }) => {
  await page.goto("/");
  const icons = page.locator(".hero-icons .hi");
  if (isMobile) {
    await expect(page.locator(".hero-icons")).toBeHidden();
    return;
  }
  await expect(icons).toHaveCount(12);
  await page.waitForTimeout(1500);
  // the boxes of the words themselves, not of the full-width blocks they sit in
  const text = await page.evaluate(() => {
    const boxes: { x: number; y: number; width: number; height: number }[] = [];
    for (const el of document.querySelectorAll(".hero h1, .hero-sub, .slogan")) {
      const range = document.createRange();
      range.selectNodeContents(el);
      for (const r of range.getClientRects()) boxes.push({ x: r.x, y: r.y, width: r.width, height: r.height });
    }
    for (const el of document.querySelectorAll(".hero-cta .btn")) {
      const r = el.getBoundingClientRect();
      boxes.push({ x: r.x, y: r.y, width: r.width, height: r.height });
    }
    return boxes;
  });
  for (const icon of await icons.all()) {
    const b = (await icon.locator("svg").boundingBox())!;
    for (const t of text) {
      // they fall the whole height, so their lane must stay clear of every line of text
      const overlap = b.x < t.x + t.width && b.x + b.width > t.x;
      expect(overlap).toBe(false);
    }
  }
  await expect(icons).toHaveCount(12);
  // they keep falling
  const first = icons.first();
  const y0 = (await first.boundingBox())!.y;
  await page.waitForTimeout(800);
  expect((await first.boundingBox())!.y).toBeGreaterThan(y0);
  for (const name of ["TikTok", "YouTube", "X", "Instagram", "LinkedIn", "Facebook"]) {
    const drop = page.locator(`.hi[data-platform="${name}"]`).first();
    const logo = drop.locator("svg");
    const before = await logo.innerHTML();
    // a falling logo may be above or below the visible band right now, so point at it directly
    await drop.dispatchEvent("pointerenter");
    await expect.poll(() => logo.innerHTML(), { message: name }).not.toBe(before);
  }
});

test("the newer features each show a whole-window recording that plays on screen, with real app logos", async ({ page, request, isMobile }) => {
  await page.goto("/");
  if (isMobile) await openFolds(page);
  const section = page.getByRole("region", { name: "Everything around the clip, too" });
  const shots = section.locator(".shot video");
  await expect(shots).toHaveCount(11);
  for (const v of await shots.all()) {
    await v.scrollIntoViewIfNeeded();
    await expect.poll(() => v.evaluate((x: HTMLVideoElement) => [x.videoWidth, x.videoHeight])).toEqual([1600, 1000]);
    // measured once its row has finished sliding in (it comes in slightly turned)
    await expect.poll(() => v.evaluate((x) => getComputedStyle(x.closest(".shot")!).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
    const box = (await v.boundingBox())!;
    expect(Math.abs(box.width / box.height - 16 / 10)).toBeLessThan(0.02);
    for (const attr of ["src", "poster"]) {
      const url = (await v.getAttribute(attr))!;
      expect((await request.get(url)).status(), url).toBe(200);
    }
    await expect(v).toHaveAttribute("aria-label", /^Screen recording: /);
  }
  const zoom = section.locator(".shot video").first();
  await zoom.scrollIntoViewIfNeeded();
  await expect.poll(() => zoom.evaluate((x: HTMLVideoElement) => !x.paused && x.currentTime > 0), { timeout: 15_000 }).toBe(true);
  // every app chip carries a drawn mark, and none renders at zero size
  for (const mark of await section.locator(".logo-chips li .bi, .logo-chips li .fl, .also-logos .bi").all()) {
    const b = (await mark.boundingBox())!;
    expect(b.width).toBeGreaterThan(14);
    expect(b.height).toBeGreaterThan(14);
  }
  await expect(section.getByRole("list", { name: "Also in takewon" }).getByRole("listitem")).toHaveCount(4);
  // the meeting apps sit side by side, Microsoft Teams next to Google Meet, each chip only as wide as its name
  const meet = section.getByRole("list", { name: /Meeting recordings.*: apps/ });
  const chips = await Promise.all(["Zoom", "Google Meet", "Microsoft Teams"].map((n) => meet.getByRole("listitem").filter({ hasText: n }).boundingBox()));
  if ((page.viewportSize()?.width ?? 0) >= 900) {
    expect(Math.abs(chips[2]!.y - chips[1]!.y)).toBeLessThan(2);
    expect(chips[2]!.x).toBeGreaterThan(chips[1]!.x + chips[1]!.width);
  }
  expect(chips[0]!.width).toBeLessThan(chips[2]!.width);
  // the AI apps sit in one row too
  const ai = section.getByRole("list", { name: /AI apps you already use: apps/ }).getByRole("listitem");
  if ((page.viewportSize()?.width ?? 0) >= 900) {
    const ys = await ai.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
    expect(new Set(ys).size).toBe(1);
  }
  expect(await page.evaluate(() => document.scrollingElement!.scrollWidth > innerWidth + 1)).toBe(false);
});

test("the engine section lives on the About page, not the home page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#engine")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Free engine. Fine-tuned shell." })).toHaveCount(0);
  await page.goto("/about");
  await expect(page.locator("#engine")).toHaveCount(1);
});

test("the engine section lays the five ways on one rail, ending on the shell, with nothing overflowing", async ({ page, isMobile }) => {
  await page.goto("/about");
  const ways = page.locator(".ways");
  await ways.scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "Free engine. Fine-tuned shell." })).toBeVisible();
  const items = ways.locator(".ways-list > li");
  await expect(items).toHaveCount(5);
  await expect(items.last()).toHaveClass(/ours/);
  await expect(items.last()).toContainText("takewon, the fine-tuned shell");
  const boxes = await Promise.all((await items.all()).map((i) => i.boundingBox()));
  if (isMobile) {
    // one under another on a phone
    for (let i = 1; i < boxes.length; i++) expect(boxes[i]!.y).toBeGreaterThan(boxes[i - 1]!.y);
  } else {
    // side by side on a wide screen, left to right
    for (let i = 1; i < boxes.length; i++) expect(boxes[i]!.x).toBeGreaterThan(boxes[i - 1]!.x);
  }
  for (const item of await items.all()) expect(await item.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
});

test("the Editing with AI tab says what it costs today and what changes", async ({ page, isMobile }) => {
  // phones show every case as a stacked card instead of tabs; phone.spec.ts checks those
  test.skip(isMobile);
  await page.goto("/");
  await pickTab(page, isMobile, "Editing With AI");
  const panel = page.locator("#case-panel");
  await expect(panel).toContainText("Stop spending your AI limits on the same edit.");
  await expect(panel.locator(".case-without")).toContainText("Without takewon");
  await expect(panel.locator(".case-outs li")).toHaveCount(4);
});

test("the FAQ answers what you pay for when the editing engine is free", async ({ page }) => {
  await page.goto("/");
  const q = page.getByText("If the editing engine is free, what am I paying for?");
  await q.scrollIntoViewIfNeeded();
  await q.click();
  await expect(page.getByText(/You never pay for the processing itself/)).toBeVisible();
});

test("the About page is in the menu and tells the five chapters", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    const phone = page.locator("#mnav");
    await phone.getByRole("button", { name: "Resources" }).click();
    await phone.getByRole("link", { name: /^About/ }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Resources" }).click();
    await page.getByRole("list", { name: "Resources" }).getByRole("link", { name: /^About/ }).click();
  }
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator(".chapter")).toHaveCount(5);
  await page.locator(".chapter-shell").scrollIntoViewIfNeeded();
  await expect(page.locator(".chapter-shell h3")).toBeVisible();
});

test("the ask comes straight after the scene, and How it works leads to the scene itself", async ({ page, isMobile }) => {
  await page.goto("/");
  const how = page.locator("#how-it-works");
  await expect(how.getByRole("heading", { level: 2 })).toHaveText("One recording in. A clip for every feed out.");
  const ask = page.locator(".mid-cta");
  await expect(ask.getByRole("heading", { level: 2 })).toHaveText("Use AI once. Every recording after that runs by itself.");
  expect(await page.evaluate(() => document.querySelector(".split")!.nextElementSibling!.className)).toBe("mid-cta");
  await ask.scrollIntoViewIfNeeded();
  const btn = (await ask.getByRole("link", { name: "Join the Beta" }).boundingBox())!;
  expect(btn.height).toBeGreaterThanOrEqual(44);
  if (isMobile) expect(btn.width).toBeGreaterThan(page.viewportSize()!.width * 0.7);
  await expect(page.getByText("Use AI once. Not on every video.")).toHaveCount(0);
});

test("the page ends on one centred ask, with the button before the email address", async ({ page }) => {
  await page.goto("/");
  const early = page.locator("#early");
  await early.scrollIntoViewIfNeeded();
  const vw = page.viewportSize()!.width;
  const btn = (await early.locator(".early-cta a").boundingBox())!;
  const socials = (await early.locator(".socials").boundingBox())!;
  expect(btn.y + btn.height).toBeLessThanOrEqual(socials.y);
  expect(Math.abs(btn.x + btn.width / 2 - vw / 2)).toBeLessThan(24);
  const mail = early.locator(".socials a");
  await expect(mail).toHaveCount(1);
  await expect(mail).toHaveAttribute("href", "mailto:support@takewon.com");
  await expect(mail).toBeVisible();
  await expect(page.locator("#faq a[href^='mailto:']")).toHaveText("support@takewon.com");
  await expect(page.locator("footer.foot").getByRole("link", { name: "Contact" })).toHaveAttribute("href", "mailto:support@takewon.com");
});

test("the feeds section shows the agent badge and the brand every clip carries, inside the screen", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator(".platforms");
  await sec.scrollIntoViewIfNeeded();
  await expect(sec.locator(".agent-badge")).toBeVisible();
  await expect(sec.locator(".agent-badge svg.lucide-bot")).toBeVisible();
  await expect(sec.locator(".shift-brand li")).toHaveCount(4);
  await expect(sec.locator(".shift-cap")).toBeVisible();
  const frame = (await sec.locator(".shift-frame").boundingBox())!;
  const team = (await sec.locator(".shift-team").boundingBox())!;
  const plat = (await sec.locator(".shift-logo").boundingBox())!;
  expect(team.x - frame.x).toBeLessThan(frame.width / 4);
  expect(frame.x + frame.width - (plat.x + plat.width)).toBeLessThan(frame.width / 4);
  const vw = page.viewportSize()!.width;
  for (const li of await sec.locator(".shift-brand li").all()) {
    const b = (await li.boundingBox())!;
    expect(b.x + b.width).toBeLessThanOrEqual(vw);
  }
});

test("the early-access form asks a flood from one address to wait", async ({ page }) => {
  await page.goto("/");
  // Six quick sign-ups from one browser, through the real route: the sixth waits.
  // Each run is its own visitor, so the desktop, phone and retry runs don't share an allowance.
  const address = `198.51.100.${Math.floor(Math.random() * 250) + 1}-${Date.now()}`;
  const statuses = await page.evaluate(async (from) => {
    const seen: number[] = [];
    for (let i = 0; i < 6; i++) {
      const res = await fetch("/api/early-access", { method: "POST", headers: { "content-type": "application/json", "x-real-ip": from }, body: "{}" });
      seen.push(res.status);
    }
    return seen;
  }, address);
  expect(statuses.slice(0, 5).every((status) => status !== 429)).toBe(true);
  expect(statuses[5]).toBe(429);
});

// Old names are built from pieces so the repo-wide name check stays clean.
const OLD_NAMES = new RegExp(["NCA (Toolkit )?Dash" + "board", "Kon" + "tifi", "Kon" + "tentifi"].join("|"), "i");

test("the pages call the product takewon, never the dashboard or an old name", async ({ page }) => {
  for (const path of ["/", "/pricing", "/about"]) {
    await page.goto(path);
    const text = await page.locator("body").innerText();
    const labels = await page.$$eval("[aria-label], [alt], [title]", (els) => els.map((e) => [e.getAttribute("aria-label"), e.getAttribute("alt"), e.getAttribute("title")].filter(Boolean).join(" ")));
    for (const words of [text, ...labels]) {
      expect(words, path).not.toMatch(/\bdashboard\b/i);
      expect(words, path).not.toMatch(OLD_NAMES);
    }
  }
});

test("every page writes takewon lowercase, in its text, labels, title and share text", async ({ page }) => {
  for (const path of ["/", "/pricing", "/about", "/privacy", "/terms", "/licence", "/support", "/docs/ai-apps"]) {
    await page.goto(path);
    const text = await page.locator("body").innerText();
    const labels = await page.$$eval("[aria-label], [alt], [title]", (els) => els.map((e) => [e.getAttribute("aria-label"), e.getAttribute("alt"), e.getAttribute("title")].filter(Boolean).join(" ")));
    const meta = await page.$$eval("meta[content]", (els) => els.map((e) => e.getAttribute("content") ?? ""));
    // "Takewon License" is the licence's own name, as its LICENSE file gives it
    for (const words of [text, await page.title(), ...labels, ...meta]) expect(words, path).not.toMatch(/\bTakewon\b(?! License)/);
    expect(await page.title(), path).toMatch(/takewon/);
  }
});

// Chowderr 2026-12-02: Docs belong under Resources, with the two talks
test("the footer's resources are the docs, the questions and the two talks", async ({ page }) => {
  await page.goto("/");
  const links = page.getByRole("navigation", { name: "Resources" }).getByRole("link");
  await expect(links).toHaveText(["Docs", "Use from AI Apps", "Questions", "Claude Code Creators Summit Talk", "The KINN Talk"]);
  await expect(page.getByRole("navigation", { name: "Product" }).getByRole("link")).toHaveText(["Features", "How It Works", "Pricing", "Beta"]);
  for (const path of ["/", "/pricing", "/about"]) {
    await page.goto(path);
    expect(await page.locator('a[href*="Y8og6PdvJ3D4y9VjdHRMX1"], a[href*="luma"]').count(), path).toBe(0);
  }
});

test("the try-it demo never names the toolkit and the formats picture has no small print", async ({ page }) => {
  await page.goto("/");
  const demo = await page.locator("#try-it").innerText();
  expect(demo).not.toMatch(/toolkit/i);
  const body = await page.locator("body").innerText();
  expect(body).not.toMatch(/Set once in Settings|Checked on \d/);
});

test("the hero has no See the automations button", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero-cta").getByText("See the automations")).toHaveCount(0);
});

test("the Also in takewon cards fill every row, with no empty gap", async ({ page }) => {
  await page.goto("/");
  const grid = page.locator("ul.also");
  await grid.scrollIntoViewIfNeeded();
  const { gw, rows } = await grid.evaluate((g) => {
    const gb = g.getBoundingClientRect();
    const byRow = new Map<number, number>();
    for (const li of Array.from(g.children)) {
      const r = li.getBoundingClientRect();
      const key = Math.round(r.top);
      byRow.set(key, (byRow.get(key) ?? 0) + r.width);
    }
    return { gw: gb.width, rows: [...byRow.values()] };
  });
  expect(rows.length).toBeGreaterThan(0);
  // each row's cards plus the gaps between them reach across the whole grid
  for (const w of rows) expect(w).toBeGreaterThan(gw - 40);
});

test("each page has its own share card and description", async ({ page, request }) => {
  const want = {
    "/": { title: "takewon: Your content, social media ready.", desc: /sized for TikTok, Instagram, YouTube, LinkedIn, Facebook and X/ },
    "/about": { title: "About takewon", desc: /Why takewon exists/ },
    "/pricing": { title: "takewon pricing", desc: /takewon is source-available\. Start free with Community/ },
  } as const;
  const images = new Set<string>();
  for (const [path, w] of Object.entries(want)) {
    await page.goto(path);
    const meta = (p: string) => page.locator(`meta[property="${p}"], meta[name="${p}"]`).first().getAttribute("content");
    expect(await meta("og:title"), path).toBe(w.title);
    expect(await meta("og:description"), path).toMatch(w.desc);
    expect(await meta("description"), path).toMatch(w.desc);
    expect(await meta("twitter:card"), path).toBe("summary_large_image");
    for (const key of ["og:image", "twitter:image"]) {
      const url = new URL((await meta(key))!);
      const res = await request.get(url.pathname);
      expect(res.status(), `${path} ${key}`).toBe(200);
      expect(res.headers()["content-type"]).toContain("image/png");
      const png = await res.body();
      // a PNG's width and height sit at bytes 16 and 20
      expect([png.readUInt32BE(16), png.readUInt32BE(20)], `${path} ${key}`).toEqual([1200, 630]);
      if (key === "og:image") images.add(url.pathname.split("?")[0]!);
    }
    expect(await meta("og:image:alt"), path).toContain(w.title.replace("takewon: ", ""));
  }
  expect(images.size).toBe(3);
});

test("the ask after the scene shows the content factory line, ending at the six feeds' real logos", async ({ page }) => {
  await page.goto("/");
  const box = page.locator(".mid-cta-in");
  for (let k = 0; k < 4; k++) {
    await page.evaluate(() => {
      const e = document.querySelector(".mid-cta-in")!;
      document.documentElement.style.scrollBehavior = "auto";
      scrollTo(0, e.getBoundingClientRect().top + scrollY - 150);
    });
    await page.waitForTimeout(300);
  }
  await expect(box).toHaveClass(/is-in/);
  await expect(box.locator(".fline-in")).toContainText("interview.mp4");
  await expect(box.locator(".fline-st")).toHaveCount(5);
  const feeds = box.locator(".fline-feed");
  await expect(feeds).toHaveCount(6);
  expect(await feeds.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.feed))).toEqual(["tiktok", "instagram", "youtube", "linkedin", "facebook", "x"]);
  await expect(feeds.last().locator("svg, img").first()).toBeVisible();
  // no logo covers the words or the button, and every logo stays inside the panel
  const pb = (await box.boundingBox())!;
  const words = await box.locator("h2, p, .btn").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
  for (const f of await feeds.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()))) {
    expect(f.left).toBeGreaterThanOrEqual(pb.x - 1);
    expect(f.right).toBeLessThanOrEqual(pb.x + pb.width + 1);
    for (const w of words) {
      const overlap = f.left < w.right && w.left < f.right && f.top < w.bottom && w.top < f.bottom;
      expect(overlap).toBe(false);
    }
  }
});

test("the AI apps page has every app, n8n too, sign in, with no API keys to make", async ({ page }) => {
  await page.goto("/docs/ai-apps");
  await expect(page.getByRole("heading", { level: 3, name: "n8n" })).toBeVisible();
  await expect(page.getByText("Set Authentication to MCP OAuth2", { exact: false })).toBeVisible();
  await expect(page.getByText("There are no API keys to make or look after.")).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Bearer");
});

// Chowderr 2026-11-26: the toolkit is not named anywhere on the site, except the About story
// and the licence note in the terms. (/pricing named it for a while from 2026-11-28; it no longer does.)
// The server install page is left out: it quotes the dashboard's own "Do you have a toolkit?" question and TOOLKIT_API_KEY.
for (const path of ["/", "/pricing", "/beta", "/support", "/privacy", "/licence", ...DOC_PATHS.filter((p) => p !== "/docs/self-hosting/install-server")]) {
  test(`${path} never names the toolkit`, async ({ page }) => {
    await page.goto(path);
    const text = await page.evaluate(() => document.body.innerText + " " + document.title + " " + [...document.querySelectorAll("[alt],[aria-label],meta[content]")].map((e) => e.getAttribute("alt") ?? e.getAttribute("aria-label") ?? e.getAttribute("content")).join(" "));
    expect(text).not.toMatch(/toolkit/i);
  });
}

// Chowderr 2026-11-27, "it seems like a step 4 is missing": the form has three steps, and the
// progress bar and the closing steps had a blank fourth slot. Both now end at the last step.
test("the form's progress bar and the closing steps end at the last step, with no empty slot", async ({ page }) => {
  await page.goto("/pricing");
  const steps = page.locator(".early-steps");
  await steps.evaluate((e) => e.scrollIntoView({ block: "center" }));
  const rows = await steps.evaluate((g) => {
    const gw = g.getBoundingClientRect().width;
    const byRow = new Map<number, number>();
    for (const li of Array.from(g.children)) {
      const r = li.getBoundingClientRect();
      const key = Math.round(r.top);
      byRow.set(key, (byRow.get(key) ?? 0) + r.width);
    }
    return [...byRow.values()].map((w) => gw - w);
  });
  expect(rows.length).toBeGreaterThan(0);
  // each row's cards plus the gaps between them reach across the whole grid
  for (const gap of rows) expect(gap).toBeLessThan(40);

  await page.locator(".early-cta").getByRole("link", { name: "Join the Beta" }).click();
  const bar = page.locator("[role=dialog] .ea-progress");
  await expect(bar.locator("li")).toHaveCount(3);
  const { right, end } = await bar.evaluate((b) => ({
    right: b.getBoundingClientRect().right,
    end: (b.lastElementChild as HTMLElement).getBoundingClientRect().right,
  }));
  // the last segment ends where the bar ends
  expect(Math.abs(right - end)).toBeLessThanOrEqual(1);
});

test("every docs page answers and the index opens each one", async ({ page }) => {
  for (const path of DOC_PATHS) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.locator("#nd-page a[href*='github.com']").count(), path).toBe(0);
  }
  await page.goto("/docs/self-hosting");
  await page.locator("#nd-page .prose").getByRole("link", { name: /Install with your AI agent/ }).click();
  await expect(page).toHaveURL(/\/docs\/self-hosting\/install-with-ai$/);
  await expect(page.locator("#nd-page figure")).toHaveCount(2);
});

test("the AI install prompts fit the page, with no box wider than the screen", async ({ page }) => {
  await page.goto("/docs/self-hosting/install-with-ai");
  const width = await page.evaluate(() => document.documentElement.clientWidth);
  for (const box of await page.locator("#nd-page figure").all()) {
    const b = (await box.boundingBox())!;
    expect(b.x + b.width).toBeLessThanOrEqual(width + 1);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
});

test.describe("footer timeline", () => {
  const expected: Record<string, string[]> = {
    "/": ["Intro", "Proof", "How", "Once", "Ready-mades", "Around", "Try it", "Feeds", "Who", "Fees", "FAQ", "Beta", "End"],
    "/pricing": ["Pricing", "Compare", "FAQ", "Beta", "End"],
    "/terms": ["Top", "Account", "Content", "Not allowed", "Payment", "Refunds", "Licence", "Services", "AI", "Availability", "Liability", "Ending", "Law", "Changes", "Contact", "End"],
  };

  for (const path of ["/", "/pricing", "/about", "/beta", "/support", "/privacy", "/terms", "/licence"]) {
    test(`${path} has the timeline, its playhead follows the scroll and the page end is never under it`, async ({ page }) => {
      await page.goto(path);
      const bar = page.getByTestId("timeline");
      await expect(bar).toBeVisible();
      const clips = bar.getByRole("navigation", { name: "Page sections" }).locator("button");
      await expect(clips.last()).toHaveText("End");
      if (expected[path]) await expect(clips).toHaveText(expected[path]);
      const head = bar.locator(".tl-head");
      const x0 = (await head.boundingBox())!.x;
      // scroll the way a person does: the beta page's stacked cards hold the scroll until they have passed
      await expect
        .poll(async () => {
          await page.mouse.wheel(0, 2000);
          return page.evaluate(() => Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2);
        }, { timeout: 30_000, intervals: [150] })
        .toBe(true);
      await expect.poll(async () => (await head.boundingBox())!.x).toBeGreaterThan(x0 + 100);
      await expect(clips.last()).toHaveAttribute("aria-current", "location");
      await expect(bar.locator(".tl-time")).not.toHaveText("00:00:00:00");
      // the last line of the footer sits above the bar, not behind it
      const barTop = (await bar.boundingBox())!.y;
      const footBottom = await page.locator("footer.foot").evaluate((f) => f.getBoundingClientRect().bottom);
      expect(footBottom).toBeLessThanOrEqual(barTop + 1);
      expect(await bar.textContent()).not.toMatch(/toolkit/i);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    });
  }

  test("clicking a clip jumps to its section", async ({ page, isMobile }) => {
    test.skip(isMobile, "on phones the clips fold into a progress line");
    await page.goto("/");
    await page.getByRole("button", { name: "Go to FAQ" }).click();
    await expect(page.locator("#faq")).toBeInViewport();
    await expect(page.getByRole("button", { name: "Go to FAQ" })).toHaveAttribute("aria-current", "location");
  });

  test("on a phone it is a slim progress line with no labels", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone layout");
    await page.goto("/");
    const bar = page.getByTestId("timeline");
    expect((await bar.boundingBox())!.height).toBeLessThanOrEqual(48);
    await expect(bar.locator(".tl-clip span").first()).toBeHidden();
    await expect(bar.getByRole("link", { name: "Join the Beta" })).toBeVisible();
  });
});

test("the takewon Discord is in the footer and on the support page, with Discord's logo", async ({ page }) => {
  const invite = "https://discord.gg/DxSJu4Ypgn";
  await page.goto("/");
  const foot = page.locator("footer.foot");
  const icon = foot.getByRole("link", { name: "Join the takewon Discord" });
  await expect(icon).toHaveAttribute("href", invite);
  await expect(icon.locator("svg")).toBeVisible();
  await expect(foot.getByRole("link", { name: "Discord", exact: true })).toHaveAttribute("href", invite);

  await page.goto("/support");
  const join = page.locator("main").getByRole("link", { name: "Join the takewon Discord" });
  await expect(join).toBeVisible();
  await expect(join).toHaveAttribute("href", invite);
  await expect(join.locator("svg")).toHaveAttribute("fill", "#5865F2");
  await expect(page.getByText(/account or billing go to support@takewon\.com/)).toBeVisible();
  // no sideways scroll on a phone or desktop
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("the home page carries Zoom's domain check in its head", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('head meta[name="zoom-domain-verification"]')).toHaveAttribute(
    "content",
    "ZOOM_verify_ca4e01fef7fb479ca55d952f40f0d783",
  );
});

// The Teams Store asks the privacy policy to say what the Teams app reads and keeps
test("the privacy policy has a Microsoft Teams section, on desktop and phone", async ({ page }) => {
  await page.goto("/privacy");
  const heading = page.getByRole("heading", { level: 2, name: "Microsoft Teams and Microsoft 365" });
  await expect(heading).toBeVisible();
  await heading.scrollIntoViewIfNeeded();
  await expect(page.getByText("ignores the rest without keeping them")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
