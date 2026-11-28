import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BlurFade, NumberTicker } from "./magicui";
import { AnimatedGroup, TextEffect, TransitionPanel } from "./primitives";
import { RangeWithLabels, Switch } from "./registries";

// With reduced motion every piece must show its final state at once.
function reduceMotion(on: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({ matches: on && query.includes("reduce"), media: query, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false }) as MediaQueryList,
  );
}

afterEach(() => vi.restoreAllMocks());

describe("the ported motion pieces", () => {
  it("a number ticker shows its exact final value with reduced motion", () => {
    reduceMotion(true);
    render(<NumberTicker value={6000} prefix="$" />);
    expect(screen.getByText("$6,000")).toBeInTheDocument();
  });

  it("blur fade and animated group keep their content in the page", () => {
    reduceMotion(true);
    render(
      <>
        <BlurFade>
          <p>faded in</p>
        </BlurFade>
        <AnimatedGroup>
          <span>first</span>
          <span>second</span>
        </AnimatedGroup>
      </>,
    );
    expect(screen.getByText("faded in")).toBeInTheDocument();
    expect(screen.getByRole("list")).toHaveTextContent("firstsecond");
  });

  it("a text effect headline reads as one plain sentence to screen readers, tags removed", () => {
    reduceMotion(false);
    render(<TextEffect as="h1" text="One recording in. A clip for [every feed] out." />);
    expect(screen.getByRole("heading", { level: 1, name: "One recording in. A clip for every feed out." })).toBeInTheDocument();
  });

  it("a transition panel shows only the active child", () => {
    reduceMotion(true);
    render(<TransitionPanel active={1}>{[<p key="a">first panel</p>, <p key="b">second panel</p>]}</TransitionPanel>);
    expect(screen.getByText("second panel")).toBeInTheDocument();
    expect(screen.queryByText("first panel")).toBeNull();
  });

  it("the slider reports its value and the switch reports a press", () => {
    const onChange = vi.fn();
    const onToggle = vi.fn();
    render(
      <>
        <RangeWithLabels id="ppl" label="People editing" value={1} min={1} max={10} onChange={onChange} marks={[1, 5, 10]} />
        <Switch on={false} onToggle={onToggle} left="Typical" right="takewon" label="Show takewon" />
      </>,
    );
    fireEvent.change(screen.getByLabelText("People editing"), { target: { value: "5" } });
    expect(onChange).toHaveBeenCalledWith(5);
    fireEvent.click(screen.getByRole("button", { name: "Show takewon" }));
    expect(onToggle).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Show takewon" })).toHaveAttribute("aria-pressed", "false");
  });
});
