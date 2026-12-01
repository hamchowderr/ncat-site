import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("the editions doc", () => {
  it("compares the free Community edition with the licence key, row by row", async () => {
    const { default: EditionsPage } = await import("./page");
    render(<EditionsPage />);
    const table = screen.getByRole("table", { name: "Community edition and the licence key compared" });
    const rows = Array.from(table.querySelectorAll("tbody tr")).map((r) => Array.from(r.children).map((c) => c.textContent));
    expect(rows).toContainEqual(["People per team", "One", "As many as you like"]);
    expect(rows).toContainEqual(["Client review", "No", "Yes"]);
    expect(screen.getByRole("link", { name: "Licence" })).toHaveAttribute("href", "/licence");
  });
});
