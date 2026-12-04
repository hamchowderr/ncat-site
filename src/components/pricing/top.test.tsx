import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CODE_URL, CONTACT_HREF } from "@/lib/contact";
import { HERO_TITLE } from "@/lib/pricing";
import { EDITIONS, EDITION_TABLE, PAID_NAME, PricingTop, TOP_LEDE } from "./Top";
import { viewCells } from "./EditionTable";

afterEach(() => window.history.replaceState(null, "", "/pricing"));

describe("pricing top", () => {
  it("states the three editions from the licence facts", () => {
    // Chowderr 2026-12-01: like n8n, the paid self-hosted plan is last, named as a plan, with no price
    expect(EDITIONS.map((e) => e.name)).toEqual(["Community", "Hosted", PAID_NAME]);
    expect(PAID_NAME).not.toMatch(/licen[cs]e key/i);
    const [community, hosted, key] = EDITIONS;
    expect(community!.price).toBe("Free");
    expect(community!.cta.href).toBe(CODE_URL);
    expect(community!.items.join(" ")).toMatch(/Webhooks and the MCP server/);
    expect(key!.price).toBe("Contact Us");
    expect(key!.cta).toMatchObject({ label: "Contact Us", href: CONTACT_HREF });
    expect(key!.items.join(" ")).toMatch(/Team members in one team.*More than one team.*Approvals.*Client review/);
    expect(hosted!.price).toBe("Credits");
  });

  it("gives each table row a value for every edition, and keeps team features off Community", () => {
    for (const g of EDITION_TABLE) for (const r of g.rows) expect(r, r[0]).toHaveLength(4);
    const rows = Object.fromEntries(EDITION_TABLE.flatMap((g) => g.rows).map((r) => [r[0], r.slice(1)]));
    for (const paid of ["More than one team", "Approvals", "Client review"]) expect(rows[paid]).toEqual([false, true, true]);
    expect(rows["We run it for you"]).toEqual([false, true, false]);
    // Chowderr 2026-12-01: the desktop app opens a hosted takewon too
    expect(rows["The desktop app for Mac, Windows and Linux"]).toEqual([true, true, true]);
    expect(rows["Every editing step"]).toEqual([true, true, true]);
    // only what a user can see in the app today (checked 2026-12-02): no two-factor setup, no run search
    expect(Object.keys(rows)).not.toContain("Two-factor sign-in");
    expect(Object.keys(rows)).not.toContain("Search run history");
    expect(rows["Webhooks in and out"]).toEqual([true, true, true]);
    expect(rows["Use it from AI apps through the MCP server"]).toEqual([true, true, true]);
  });

  it("shows the headline, every edition and the table, and never the old wording", () => {
    const { container } = render(<PricingTop />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(HERO_TITLE);
    expect(container).toHaveTextContent(TOP_LEDE);
    for (const e of EDITIONS) expect(screen.getByRole("heading", { level: 2, name: new RegExp(`^${e.name}`) })).toBeInTheDocument();
    const table = screen.getByRole("table", { name: "What each edition includes" });
    // Cloud first, like n8n's switch
    expect(Array.from(table.querySelectorAll("thead th")).map((c) => c.textContent)).toEqual(["Feature", "Hosted"]);
    expect(screen.getByRole("link", { name: /Get the Code on GitHub/ })).toHaveAttribute("href", CODE_URL);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/toolkit|open source|pay once|own it|no server|app\.takewon\.com|Also free/i);
    expect(text).not.toMatch(/\bTakewon\b/);
    expect(text).not.toMatch(/\$\s?\d/);
  });

  it("marks exactly the features the app's licence package sells as paid, and its registered ones as a free key", () => {
    // takewon packages/license: PAID_FEATURES sharing, team_projects, approvals, client_review;
    // REGISTERED_FEATURES automation_folders, run_history_search (no search screen in the app yet, so not listed)
    const rows = EDITION_TABLE.flatMap((g) => g.rows);
    const paid = rows.filter((r) => r[1] === false && r[2] === true && r[3] === true).map((r) => r[0]);
    expect(paid).toEqual(["More than one team", "Approvals", "Client review"]);
    const members = rows.find((r) => r[0] === "Members in a team")!;
    expect(members.slice(1)).toEqual(["Just you", "Any number", "Any number"]);
    const registered = rows.filter((r) => r[1] === "Free key, coming").map((r) => r[0]);
    expect(registered).toEqual(["Folders for automations"]);
  });

  it("says Cloud only or Self-hosted only when a row is off in the whole view but on in the other", () => {
    expect(viewCells([false, true, false], "self-hosted")).toEqual({ only: "Cloud only" });
    expect(viewCells([true, false, true], "cloud")).toEqual({ only: "Self-hosted only" });
    expect(viewCells([false, true, true], "self-hosted")).toEqual({ cells: [false, true] });
    expect(viewCells([false, false, true], "cloud")).toEqual({ only: "Self-hosted only" });
    expect(viewCells(["Unlimited", "Credits", "Unlimited"], "cloud")).toEqual({ cells: ["Credits"] });
  });

  it("switches between Cloud and Self-hosted with a click or the arrow keys, and keeps the view in the address", async () => {
    render(<PricingTop />);
    const list = screen.getByRole("tablist", { name: "Where it runs" });
    const [cloud, self] = within(list).getAllByRole("tab");
    expect(cloud).toHaveAccessibleName("Cloud");
    expect(self).toHaveAccessibleName("Self-hosted");
    expect(cloud!.querySelector('svg[data-icon="cloud"]')).not.toBeNull();
    expect(self!.querySelector('svg[data-icon="self-hosted"]')).not.toBeNull();
    expect(cloud).toHaveAttribute("aria-selected", "true");
    const table = () => screen.getByRole("table", { name: "What each edition includes" });
    expect(within(table()).getByRole("row", { name: /Read and change the code/ })).toHaveTextContent("Self-hosted only");

    fireEvent.mouseDown(self!);
    expect(self).toHaveAttribute("aria-selected", "true");
    expect(window.location.search).toBe("?view=self-hosted");
    expect(Array.from(table().querySelectorAll("thead th")).map((c) => c.textContent)).toEqual(["Feature", "Community", PAID_NAME]);
    expect(within(table()).getByRole("row", { name: /We run it for you/ })).toHaveTextContent("Cloud only");
    expect(within(table()).getByRole("row", { name: /^Approvals/ })).toHaveTextContent(/Not included.*Included/);

    fireEvent.keyDown(self!, { key: "ArrowRight" });
    await waitFor(() => expect(cloud).toHaveAttribute("aria-selected", "true"));
    expect(cloud).toHaveFocus();
    expect(window.location.search).toBe("");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", cloud!.id);
  });
});
