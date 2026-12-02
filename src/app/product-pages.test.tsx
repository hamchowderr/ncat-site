import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MENU } from "@/components/menu";
import { MCP_TOOLS } from "@/lib/mcp-tools";
import sitemap from "./sitemap";

vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: vi.fn() }), useSearchParams: () => new URLSearchParams() }));

// Chowderr 2026-12-02: "Every thing under 'Product' should have their own pages as well."
const LOAD: Record<string, () => Promise<{ default: () => React.JSX.Element }>> = {
  features: () => import("./features/page"),
  "how-it-works": () => import("./how-it-works/page"),
  "ai-apps": () => import("./ai-apps/page"),
  install: () => import("./install/page"),
};
const PRODUCT = MENU.find((g) => g.label === "Product")!.items;

describe("the Product pages", () => {
  it("every Product menu item is its own page, not a part of the home page or a doc", () => {
    for (const i of PRODUCT) {
      expect(i.href, i.label).not.toContain("#");
      expect(i.href, i.label).not.toMatch(/^\/docs\//);
    }
    expect(PRODUCT.map((i) => i.href)).toEqual(["/features", "/how-it-works", "/ai-apps", "/install", "/beta"]);
  });

  it("are in the sitemap", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    for (const i of PRODUCT) expect(urls, i.href).toContain(i.href);
  });

  it.each([
    ["features", "Every editing step in one place", "Features"],
    ["how-it-works", "From a recording to clips for every feed", "How it works"],
    ["ai-apps", "Run takewon from the AI chat app you use", "Use from AI apps"],
    ["install", "Runs on your own computer, or on a server you own", "Install on your computer"],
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

  it("/ai-apps lists every tool group from the docs and links to the setup steps", async () => {
    const { default: Page } = await import("./ai-apps/page");
    render(<Page />);
    for (const t of MCP_TOOLS) expect(screen.getByRole("heading", { name: t.group, level: 3 })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Set it up" })).toHaveAttribute("href", "/docs/ai-apps");
    expect(screen.getByRole("list", { name: "AI apps" }).textContent).toContain("ChatGPT");
  });

  it("/install links the three install guides and never says no server is needed", async () => {
    const { default: Page } = await import("./install/page");
    const { container } = render(<Page />);
    for (const href of ["/docs/install", "/docs/install-server", "/docs/install-with-ai"]) expect(container.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    expect(container.textContent).not.toMatch(/no server (required|needed)/i);
    expect(container.textContent).toContain("must be on for automations to run");
  });

  it("keep their phone-only rules out of the desktop styles", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const at = css.indexOf("/* ---------- Product pages");
    expect(at).toBeGreaterThan(0);
    expect(at).toBeLessThan(css.indexOf("/* ---------- Phones: a layout made for the phone"));
  });
});
