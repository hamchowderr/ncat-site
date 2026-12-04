import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { isEarlyAccessLink, openEarlyAccess, pickEarlyAccess } from "@/lib/prefill";
import { EarlyAccessDialog } from "./EarlyAccessDialog";

const dialog = () => screen.queryByRole("dialog");

describe("early access as a pop-up", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    history.replaceState(null, "", "/");
  });

  it("knows the site's early-access links", () => {
    expect(isEarlyAccessLink("#early")).toBe(true);
    expect(isEarlyAccessLink("/#early")).toBe(true);
    expect(isEarlyAccessLink("#templates")).toBe(false);
    expect(isEarlyAccessLink(null)).toBe(false);
  });

  it("opens from any Get early access link, without jumping down the page", () => {
    render(
      <>
        <a href="#early">Join the Beta</a>
        <EarlyAccessDialog />
      </>,
    );
    expect(dialog()).toBeNull();
    const click = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
    act(() => {
      screen.getByRole("link", { name: "Join the Beta" }).dispatchEvent(click);
    });
    expect(click.defaultPrevented).toBe(true);
    expect(dialog()).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Join the Beta" })).toBeTruthy();
    expect(dialog()!.querySelector("form")).not.toBeNull();
  });

  it("opens when the page is opened at #early", () => {
    history.replaceState(null, "", "/#early");
    render(<EarlyAccessDialog />);
    expect(dialog()).not.toBeNull();
  });

  it("keeps a half-filled form between openings, and starts fresh after a sign-up", async () => {
    render(<EarlyAccessDialog />);
    act(() => openEarlyAccess());
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ava" } });
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    act(() => openEarlyAccess());
    expect((screen.getByLabelText("Your name") as HTMLInputElement).value).toBe("Ava");
  });

  it("closes from its button", () => {
    render(<EarlyAccessDialog />);
    act(() => openEarlyAccess());
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(dialog()).toBeNull();
  });

  it("writes in what was passed and runs the after-sign-up step once it is sent", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response('{"ok":true}', { status: 200 })));
    const onSent = vi.fn();
    render(<EarlyAccessDialog />);
    const fetchMock = vi.mocked(fetch);
    act(() => openEarlyAccess("I tried the preview on a 35 s video, cut into 5 clips.", { onSent, tried: "a 35 s video, cut into 5 clips" }));
    const form = dialog()!.querySelector("form")!;
    const fill = (label: RegExp | string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
    fill("Your name", "Ava");
    fill("Email", "ava@studio.co");
    const next = () => fireEvent.click(screen.getByRole("button", { name: "Next" }));
    next();
    fireEvent.click(screen.getByLabelText("Editing agency"));
    next();
    fireEvent.click(screen.getByLabelText("2 to 5"));
    next();
    fireEvent.click(screen.getByLabelText("Podcasts"));
    next();
    next();
    fireEvent.click(screen.getByLabelText("1 to 5 hours"));
    next();
    await act(async () => {
      fireEvent.submit(form);
    });
    expect(onSent).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body))).toMatchObject({ tried: "a 35 s video, cut into 5 clips", details: "I tried the preview on a 35 s video, cut into 5 clips." });
    expect(screen.getByRole("status").textContent).toContain("You’re on the beta list");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    act(() => openEarlyAccess());
    expect((screen.getByLabelText("Your name") as HTMLInputElement).value).toBe("");
  });

  it("opens with an answer picked on the page already ticked", () => {
    render(<EarlyAccessDialog />);
    act(() => pickEarlyAccess({ field: "content", value: "podcasts" }));
    expect(dialog()).not.toBeNull();
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ava" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ava@studio.co" } });
    const next = () => fireEvent.click(screen.getByRole("button", { name: "Next" }));
    next();
    fireEvent.click(screen.getByLabelText("Creator"));
    next();
    fireEvent.click(screen.getByLabelText("Just me"));
    next();
    expect((screen.getByLabelText("Podcasts") as HTMLInputElement).checked).toBe(true);
  });
});
