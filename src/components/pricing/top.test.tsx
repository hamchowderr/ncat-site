import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CODE_URL } from "@/lib/contact";
import { HERO_TITLE, LIST_PRICE_LABEL } from "@/lib/pricing";
import { EDITIONS, PricingTop, TOP_LEDE } from "./Top";
import { TOP_VARIANTS, pickTopVariant } from "./top-variants";

describe("pricing top directions", () => {
  it("picks a known direction and falls back to A", () => {
    expect(pickTopVariant("b")).toBe("b");
    expect(pickTopVariant(["c"])).toBe("c");
    expect(pickTopVariant("z")).toBe("a");
    expect(pickTopVariant(undefined)).toBe("a");
  });

  it("states the three editions from the licence facts", () => {
    expect(EDITIONS.map((e) => e.name)).toEqual(["Community", "Licence key", "Hosted"]);
    const [community, key, hosted] = EDITIONS;
    expect(community!.price).toBe("Free");
    expect(community!.cta.href).toBe(CODE_URL);
    expect(key!.price).toBe(LIST_PRICE_LABEL);
    expect(key!.items.join(" ")).toMatch(/Team members and more than one team/);
    expect(key!.items.join(" ")).toMatch(/Approvals and client review/);
    expect(hosted!.price).toBe("Credits");
  });

  for (const v of TOP_VARIANTS) {
    it(`direction ${v} shows the headline, every edition and never the old wording`, () => {
      const { container } = render(<PricingTop v={v} />);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(HERO_TITLE);
      expect(container).toHaveTextContent(TOP_LEDE);
      const text = container.textContent ?? "";
      if (v !== "c") for (const e of EDITIONS) expect(text).toContain(e.name);
      expect(text).toMatch(/source-available/);
      expect(text).not.toMatch(/toolkit|open source|pay once|own it|no server/i);
      expect(text).not.toMatch(/\bTakewon\b/);
    });
  }

  it("direction C switches the panel when another edition is picked", () => {
    render(<PricingTop v="c" />);
    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getByText(LIST_PRICE_LABEL)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Community/ }));
    expect(screen.getByRole("tab", { name: /Community/ })).toHaveAttribute("aria-selected", "true");
    expect(within(screen.getByRole("tabpanel")).getByRole("link", { name: /Get the code on GitHub/ })).toHaveAttribute("href", CODE_URL);
  });
});
