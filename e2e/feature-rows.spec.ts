import { expect, test } from "@playwright/test";

// Items side by side in a features section line up: icons, titles and the logo rows under the
// words sit at the same height across a row, however long each item's words are.
test("feature items line up across each row", async ({ page }, info) => {
  test.skip(info.project.name === "phone", "one column on a phone");
  await page.goto("/features");
  for (const id of ["own", "also"]) {
    const section = page.locator(`section#${id}`);
    if (!(await section.count())) continue;
    const rows = await section.locator("[data-feature-item]").evaluateAll((lis) => {
      const byRow = new Map<number, { title: number; extra: number | null }[]>();
      for (const li of lis) {
        const top = Math.round(li.getBoundingClientRect().top);
        const title = Math.round(li.querySelector("h3")!.getBoundingClientRect().top);
        const ex = li.querySelector("[data-feature-extra]");
        const extra = ex ? Math.round(ex.getBoundingClientRect().top) : null;
        byRow.set(top, [...(byRow.get(top) ?? []), { title, extra }]);
      }
      return [...byRow.values()];
    });
    for (const row of rows) {
      expect(new Set(row.map((r) => r.title)).size, `${id} titles`).toBe(1);
      const extras = row.map((r) => r.extra).filter((v) => v !== null);
      expect(new Set(extras).size, `${id} logo rows`).toBeLessThanOrEqual(1);
    }
  }
});
