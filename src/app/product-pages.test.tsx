import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MENU } from "@/components/menu";
import sitemap from "./sitemap";

vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: vi.fn() }), useSearchParams: () => new URLSearchParams() }));

// Chowderr 2026-12-02: "Every thing under 'Product' should have their own pages as well."
const LOAD: Record<string, () => Promise<{ default: () => React.JSX.Element }>> = {
  features: () => import("./features/page"),
  "how-it-works": () => import("./how-it-works/page"),
};
const PRODUCT = MENU.find((g) => g.label === "Product")!.items;

describe("the Product pages", () => {
  it("Features and How it works are their own pages, not parts of the home page", () => {
    expect(PRODUCT.slice(0, 2).map((i) => i.href)).toEqual(["/features", "/how-it-works"]);
  });

  it("are in the sitemap", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    for (const i of PRODUCT.slice(0, 2)) expect(urls, i.href).toContain(i.href);
  });

  it.each([
    ["features", "Every editing step in one place", "Features"],
    ["how-it-works", "From a recording to clips for every feed", "How it works"],
  ])("/%s has its headline, its place in the menu, the beta form and the other product pages", async (dir, h1, label) => {
    const { default: Page } = await LOAD[dir]!();
    const { container } = render(<Page />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(h1);
    expect(container.querySelector(".uc-eyebrow")).toHaveTextContent(`Product/${label}`);
    expect(container.querySelector("#early")).not.toBeNull();
    const more = screen.getByRole("region", { name: "More about takewon" });
    const hrefs = within(more).getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(PRODUCT.map((i) => i.href).filter((h) => h !== `/${dir}`));
  });

  it("keep their phone-only rules out of the desktop styles", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const at = css.indexOf("/* ---------- Product pages");
    expect(at).toBeGreaterThan(0);
    expect(at).toBeLessThan(css.indexOf("/* ---------- Phones: a layout made for the phone"));
  });
});
