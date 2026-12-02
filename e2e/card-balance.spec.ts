import { expect, test } from "@playwright/test";

// Cards that sit side by side must be filled by what is in them (Chowderr, 2026-12-02: a card with
// much empty space under or beside its text "looks very terrible"). Every page is read from the
// sitemap; any boxed card in a row with a large empty strip at its bottom or right edge fails.
test("no card in a row is left with a large empty space", async ({ page, request }) => {
  test.setTimeout(240_000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname))];
  expect(paths.length).toBeGreaterThan(20);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const found: string[] = [];
  for (const path of paths) {
    await page.goto(path);
    const gaps = await page.evaluate(() => {
      const out: string[] = [];
      const boxed = (el: Element) => {
        const s = getComputedStyle(el);
        return (s.backgroundColor !== "rgba(0, 0, 0, 0)" && s.backgroundColor !== "transparent") || parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderLeftWidth) > 0;
      };
      const text = (el: Element) => {
        const r = document.createRange();
        r.selectNodeContents(el);
        const rects = [...r.getClientRects()].filter((x) => x.width > 0 && x.height > 0);
        if (!rects.length) return null;
        return { bottom: Math.max(...rects.map((x) => x.bottom)), right: Math.max(...rects.map((x) => x.right)) };
      };
      for (const row of document.querySelectorAll("main *")) {
        const d = getComputedStyle(row).display;
        if (d !== "grid" && d !== "flex") continue;
        const cards = [...row.children].filter((k) => k.getBoundingClientRect().height > 0 && boxed(k) && getComputedStyle(k).position !== "absolute");
        if (cards.length < 2) continue;
        const tops = cards.map((k) => Math.round(k.getBoundingClientRect().top));
        if (!tops.some((t, i) => tops.indexOf(t) !== i)) continue;
        for (const card of cards) {
          if (card.querySelector("video,img,iframe,canvas")) continue;
          const b = card.getBoundingClientRect();
          const s = getComputedStyle(card);
          const t = text(card);
          if (!t) continue;
          const innerH = b.height - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom);
          const innerW = b.width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
          const bottom = b.bottom - parseFloat(s.paddingBottom) - t.bottom;
          const right = b.right - parseFloat(s.paddingRight) - t.right;
          const name = (card.querySelector("h2,h3,h4,strong")?.textContent ?? card.textContent ?? "").trim().slice(0, 40);
          if (bottom > 48 && bottom / innerH > 0.3) out.push(`"${name}" empty below (${Math.round(bottom)}px)`);
          if (right > 80 && right / innerW > 0.35) out.push(`"${name}" empty beside (${Math.round(right)}px)`);
        }
      }
      return out;
    });
    for (const g of gaps) found.push(`${path}: ${g}`);
  }
  expect(found).toEqual([]);
});
