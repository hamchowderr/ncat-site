import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DocCode } from "./DocCode";

describe("DocCode", () => {
  afterEach(() => vi.useRealTimers());

  it("copies its text and says so, then goes back to Copy", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<DocCode label="Prompt" code={"line one\nline two"} />);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Copy Prompt" })));
    expect(writeText).toHaveBeenCalledWith("line one\nline two");
    expect(screen.getByRole("button", { name: "Copy Prompt" })).toHaveTextContent("Copied");
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByRole("button", { name: "Copy Prompt" })).toHaveTextContent("Copy");
  });

  it("asks you to copy by hand when the clipboard refuses", async () => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    render(<DocCode label="Prompt" code="x" />);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Copy Prompt" })));
    expect(screen.getByRole("button", { name: "Copy Prompt" })).toHaveTextContent("Select and copy");
  });
});
