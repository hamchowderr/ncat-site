import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DocCode } from "./DocCode";

describe("DocCode", () => {
  it("shows its title and text in Fumadocs' code block, with its copy button", async () => {
    // ServerCodeBlock is an async server component: resolve it, then render what it returns
    const el = DocCode({ label: "Prompt", code: "line one\nline two", lang: "bash" }) as React.ReactElement<object>;
    const block = await (el.type as (p: object) => Promise<React.ReactNode>)(el.props);
    const { container } = render(<>{block}</>);
    expect(container.querySelector("figure")).toHaveTextContent("Prompt");
    expect(container.querySelector("pre")).toHaveTextContent(/line one\s*line two/);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
});
