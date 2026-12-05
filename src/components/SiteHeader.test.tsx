import { existsSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteHeader } from "./SiteHeader";
import { MENU } from "./menu";
import { CASES } from "./sections/UseCases";
import { DISCORD_URL, TALKS } from "@/lib/contact";
import { TALKS_LIST } from "@/lib/talks";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

// Chowderr 2026-12-02: the menu works like n8n's: groups in the menu, pages under them.
// Built on shadcn Navigation Menu (computer) and Sheet + Accordion (phone).
describe("Site header menu", () => {
  it("has Product, Use cases and Resources groups, then Pricing as a plain link", () => {
    render(<SiteHeader />);
    const main = screen.getByRole("navigation", { name: "Main" });
    expect(
      within(main)
        .getAllByRole("button")
        .map((b) => b.textContent?.trim()),
    ).toEqual(["Product", "Use Cases", "Resources"]);
    expect(within(main).getByRole("link", { name: "Pricing" })).toHaveAttribute(
      "href",
      "/pricing",
    );
  });

  it("opens a group's cards on click, and Escape closes it and returns focus", () => {
    render(<SiteHeader />);
    const main = screen.getByRole("navigation", { name: "Main" });
    const uses = within(main).getByRole("button", { name: "Use Cases" });
    uses.focus();
    fireEvent.click(uses);
    expect(uses).toHaveAttribute("aria-expanded", "true");
    const list = screen.getByRole("list", { name: "Use Cases" });
    expect(
      within(list)
        .getAllByRole("link")
        .map((a) => a.querySelector(".mm-name")?.textContent),
    ).toEqual(CASES.map((c) => c.tab));
    for (const a of within(list).getAllByRole("link"))
      expect(a.querySelector(".mm-line")?.textContent).not.toBe("");
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    expect(uses).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("list", { name: "Use Cases" })).toBeNull();
    expect(document.activeElement).toBe(uses);
  });

  it("opens one group at a time", () => {
    render(<SiteHeader />);
    const main = screen.getByRole("navigation", { name: "Main" });
    fireEvent.click(within(main).getByRole("button", { name: "Product" }));
    fireEvent.click(within(main).getByRole("button", { name: "Resources" }));
    expect(
      within(main).getByRole("button", { name: "Product" }),
    ).toHaveAttribute("aria-expanded", "false");
    const res = screen.getByRole("list", { name: "Resources" });
    const hrefs = within(res)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(
      expect.arrayContaining([
        "/docs",
        DISCORD_URL,
        "/support",
        TALKS.summit,
        TALKS.kinn,
        "/about",
      ]),
    );
  });

  it("on a phone, the menu opens a sheet with each group as a section that opens in place", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    const phone = screen.getByRole("navigation", { name: "Menu" });
    const groups = within(phone).getAllByRole("button");
    expect(groups.map((b) => b.textContent)).toEqual([
      "Product",
      "Use Cases",
      "Resources",
    ]);
    expect(within(phone).queryByRole("link", { name: /Features/ })).toBeNull();
    fireEvent.click(groups[0]!);
    expect(
      within(phone).getByRole("link", { name: /Features/ }),
    ).toHaveAttribute("href", "/features");
    expect(
      within(phone).getByRole("link", { name: "Pricing" }),
    ).toHaveAttribute("href", "/pricing");
    fireEvent.click(within(phone).getByRole("link", { name: "Pricing" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("every page the menu names exists", () => {
    for (const item of MENU.flatMap((g) => g.items)) {
      if (!item.href.startsWith("/")) continue;
      const path = item.href.split("#")[0]!.replace(/^\//, "");
      const uc = /^use-cases\/(.+)$/.exec(path);
      if (uc)
        expect(
          CASES.map((c) => c.id),
          item.href,
        ).toContain(uc[1]);
      const talk = /^talks\/(.+)$/.exec(path);
      if (talk)
        expect(
          TALKS_LIST.map((t) => t.id),
          item.href,
        ).toContain(talk[1]);
      // the docs are MDX files in content/docs, served by Fumadocs
      const doc = /^docs(?:\/(.+))?$/.exec(path);
      const page = doc
        ? doc[1]?.startsWith("self-hosting") ? join("content/docs", `${doc[1].replace(/^self-hosting\/?/, "") ? doc[1] : "self-hosting/index"}.mdx`) : join("content/docs/(using)", `${doc[1] ?? "index"}.mdx`)
        : uc
          ? "src/app/(site)/use-cases/[id]/page.tsx"
          : talk
            ? "src/app/(site)/talks/[talk]/page.tsx"
            : path
              ? join("src/app/(site)", path, "page.tsx")
              : "src/app/(site)/page.tsx";
      expect(existsSync(page), item.href).toBe(true);
    }
  });
});
