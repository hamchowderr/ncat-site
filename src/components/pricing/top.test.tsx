import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CODE_URL } from "@/lib/contact";
import { HERO_TITLE, LIST_PRICE_LABEL } from "@/lib/pricing";
import { EDITIONS, EDITION_TABLE, PricingTop, TOP_LEDE } from "./Top";

describe("pricing top", () => {
  it("states the three editions from the licence facts", () => {
    expect(EDITIONS.map((e) => e.name)).toEqual(["Community", "Licence key", "Hosted"]);
    const [community, key, hosted] = EDITIONS;
    expect(community!.price).toBe("Free");
    expect(community!.cta.href).toBe(CODE_URL);
    expect(community!.items.join(" ")).toMatch(/Webhooks and the MCP server/);
    expect(key!.price).toBe(LIST_PRICE_LABEL);
    expect(key!.items.join(" ")).toMatch(/Team members in one team.*More than one team.*Approvals.*Client review/);
    expect(hosted!.price).toBe("Credits");
  });

  it("gives each table row a value for every edition, and keeps team features off Community", () => {
    for (const g of EDITION_TABLE) for (const r of g.rows) expect(r, r[0]).toHaveLength(4);
    const rows = Object.fromEntries(EDITION_TABLE.flatMap((g) => g.rows).map((r) => [r[0], r.slice(1)]));
    for (const paid of ["More than one team", "Approvals", "Client review"]) expect(rows[paid]).toEqual([false, true, true]);
    expect(rows["Every editing step"]).toEqual([true, true, true]);
    expect(rows["Webhooks and the MCP server"]).toEqual([true, true, true]);
  });

  it("shows the headline, every edition and the table, and never the old wording", () => {
    const { container } = render(<PricingTop />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(HERO_TITLE);
    expect(container).toHaveTextContent(TOP_LEDE);
    for (const e of EDITIONS) expect(screen.getByRole("heading", { level: 2, name: new RegExp(`^${e.name}`) })).toBeInTheDocument();
    const table = screen.getByRole("table", { name: "What each edition includes" });
    expect(Array.from(table.querySelectorAll("thead th")).map((c) => c.textContent)).toEqual(["Feature", "Community", "Licence key", "Hosted"]);
    expect(screen.getByRole("link", { name: /Get the code on GitHub/ })).toHaveAttribute("href", CODE_URL);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/toolkit|open source|pay once|own it|no server|app\.takewon\.com|Also free/i);
    expect(text).not.toMatch(/\bTakewon\b/);
  });
});
