import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { STAGE } from "@/components/HeroStage";
import { MENU, MENU_LINKS } from "@/components/menu";
import { EDITIONS } from "@/components/pricing/editions";
import { Footer } from "@/components/sections/Footer";
import { CASES } from "@/components/sections/use-case-data";

const SMALL = new Set(["a", "an", "the", "and", "or", "but", "for", "nor", "on", "at", "to", "by", "in", "of", "up", "as", "vs", "with", "from", "per", "via", "into"]);
const KEEP = /^(takewon|n8n|iOS)/;

/** Words that should be capitalised but are not. Buttons, menu items and short labels are in Title Case; headlines stay sentences. */
function lowerWords(label: string) {
  return label.split(/\s+/).filter((w, i) => {
    const core = w.replace(/^[^\p{L}\p{N}]+/u, "");
    if (!core || KEEP.test(core) || !/^\p{Ll}/u.test(core)) return false;
    return !(i > 0 && SMALL.has(core.toLowerCase()));
  });
}

describe("buttons, menu items and short labels use Title Case", () => {
  it("in the header menu", () => {
    const labels = [...MENU.flatMap((g) => [g.label, ...g.items.map((i) => i.label)]), ...MENU_LINKS.map((l) => l.label)];
    for (const l of labels) expect(lowerWords(l), l).toEqual([]);
  });

  it("in the footer", () => {
    const { container } = render(<Footer />);
    for (const a of container.querySelectorAll("a")) {
      const t = a.textContent!.trim();
      if (t && t.length < 48 && !/[.?!]$/.test(t)) expect(lowerWords(t), t).toEqual([]);
    }
  });

  it("on the home tabs, the use case outputs and the edition buttons", () => {
    const labels = [...STAGE.map((s) => s.tab), ...CASES.flatMap((c) => c.outputs.map((o) => o.label)), ...EDITIONS.map((e) => e.cta.label)];
    for (const l of labels) expect(lowerWords(l), l).toEqual([]);
  });

  it("knows a sentence-case label when it sees one", () => {
    expect(lowerWords("Join the beta")).toEqual(["beta"]);
    expect(lowerWords("Join the Beta")).toEqual([]);
  });
});
