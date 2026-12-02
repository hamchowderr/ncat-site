import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Announce } from "./Announce";

describe("the banner above the header", () => {
  it("says the beta is closed with invites going out, and keeps the full line on where it runs", () => {
    const { container } = render(<Announce />);
    const text = container.textContent!;
    expect(text).toMatch(/^Closed beta · Invites going out now/);
    expect(text).not.toMatch(/beta is open/i);
    expect(text).toContain("Runs on your own computer, or on a server you own");
    expect(container.querySelector("a")!.getAttribute("href")).toBe("#early");
  });
});
