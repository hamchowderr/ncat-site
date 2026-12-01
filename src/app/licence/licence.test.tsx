import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CODE_URL } from "@/lib/contact";

describe("the licence page", () => {
  it("answers the licence questions and links to the code", async () => {
    const { default: LicencePage } = await import("./page");
    const { container } = render(<LicencePage />);
    const questions = Array.from(container.querySelectorAll("h2")).map(
      (h) => h.textContent,
    );
    expect(questions).toContain("Which licence does takewon use?");
    expect(questions).toContain("Is takewon open source?");
    expect(questions).toContain("Can I contribute?");
    expect(container.querySelector(`a[href="${CODE_URL}"]`)).not.toBeNull();
  });
});
