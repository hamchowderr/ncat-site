import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TERMS_UPDATED } from "@/lib/contact";

describe("the terms page", () => {
  it("has a refunds section for the self-hosted purchase", async () => {
    const { default: TermsPage } = await import("./page");
    const { container } = render(<TermsPage />);
    const heading = container.querySelector("h2#refunds");
    expect(heading).toHaveTextContent("Refunds");
    const text = heading?.nextElementSibling?.textContent ?? "";
    expect(text).toMatch(/full refund, for any reason, if you ask before the first live session of your cohort/);
    expect(text).toMatch(/still get a full refund if we cannot get takewon running/);
  });

  it("shows the date the terms last changed", async () => {
    const { default: TermsPage } = await import("./page");
    const { container } = render(<TermsPage />);
    expect(container.textContent).toContain(TERMS_UPDATED.slice(0, 4));
  });
});
