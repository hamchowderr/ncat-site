import { act, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clipLabel, locate, readingPoint, timecode } from "@/lib/timeline";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("timeline helpers", () => {
  it("writes the timecode as hours, minutes, seconds and frames", () => {
    expect(timecode(0)).toBe("00:00:00:00");
    expect(timecode(19.6)).toBe("00:00:19:18");
    expect(timecode(3725.5)).toBe("01:02:05:15");
    expect(timecode(-3)).toBe("00:00:00:00");
  });

  it("reads the top of the page at the top and the bottom of the page at the bottom", () => {
    expect(readingPoint(0, 900, 10_000)).toBe(0);
    expect(readingPoint(9_100, 900, 10_000)).toBe(10_000);
    expect(readingPoint(4_550, 900, 10_000)).toBe(5_000);
    expect(readingPoint(0, 900, 600)).toBe(0);
  });

  it("finds the clip under the playhead and how far through it is", () => {
    const clips = [
      { label: "Intro", top: 100, height: 200 },
      { label: "Proof", top: 300, height: 100 },
    ];
    expect(locate(clips, 0)).toEqual({ index: 0, fraction: 0 });
    expect(locate(clips, 200)).toEqual({ index: 0, fraction: 0.5 });
    expect(locate(clips, 350)).toEqual({ index: 1, fraction: 0.5 });
    expect(locate(clips, 999)).toEqual({ index: 1, fraction: 1 });
    expect(locate([], 10).index).toBe(-1);
  });

  it("cuts a heading to a short label", () => {
    expect(clipLabel("Who helps us run takewon", 2)).toBe("Who helps…");
    expect(clipLabel("  Security. ")).toBe("Security");
  });
});

describe("TimelineBar", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => vi.unstubAllGlobals());

  /** jsdom lays nothing out, so each section gets a made-up height. */
  function page(sections: [string, number][], early = true) {
    const main = document.createElement("main");
    main.id = "main";
    for (const [label, h] of sections) {
      const s = document.createElement("section");
      s.dataset.clip = label;
      s.getBoundingClientRect = () => ({ top: 0, height: h }) as DOMRect;
      main.append(s);
    }
    if (early) main.lastElementChild!.id = "early";
    const foot = document.createElement("footer");
    foot.className = "foot";
    foot.getBoundingClientRect = () => ({ top: 0, height: 300 }) as DOMRect;
    document.body.append(main, foot);
    return () => {
      main.remove();
      foot.remove();
    };
  }

  it("shows one clip per section, the footer last, and jumps to a section on click", async () => {
    const done = page([
      ["Intro", 1000],
      ["Proof", 300],
      ["Beta", 900],
    ]);
    const { TimelineBar } = await import("./TimelineBar");
    await act(async () => render(<TimelineBar />));
    const nav = screen.getByRole("navigation", { name: "Page sections" });
    const clips = Array.from(nav.querySelectorAll("button"));
    expect(clips.map((b) => b.textContent)).toEqual(["Intro", "Proof", "Beta", "End"]);
    // a longer section is a longer clip
    expect(Number(clips[0].style.flexGrow)).toBeGreaterThan(Number(clips[1].style.flexGrow));
    fireEvent.click(screen.getByRole("button", { name: "Go to Proof" }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
    expect(screen.getByRole("link", { name: "Join the Beta" })).toHaveAttribute("href", "#early");
    done();
  });

  it("jumps without animating when motion is reduced, and sends pages without a form to the beta page", async () => {
    const mm = window.matchMedia;
    window.matchMedia = ((q: string) => ({ ...mm(q), matches: q.includes("reduce") })) as typeof window.matchMedia;
    const done = page([["Intro", 1000]], false);
    const { TimelineBar } = await import("./TimelineBar");
    await act(async () => render(<TimelineBar />));
    fireEvent.click(screen.getByRole("button", { name: "Go to Intro" }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "start" });
    expect(screen.getByRole("link", { name: "Join the Beta" })).toHaveAttribute("href", "/beta#early");
    window.matchMedia = mm;
    done();
  });

  it("names a clip on every section of every page, and pads the page so the bar covers nothing", () => {
    const layout = readFileSync("src/components/SiteChrome.tsx", "utf8");
    expect(layout).toMatch(/<Footer \/>\s*<TimelineBar \/>/);
    for (const f of ["Hero", "Proof", "SplitScene", "MidCta", "Features", "AroundTheClip", "TryIt", "PlatformExpert", "UseCases", "NoFees", "Faq", "EarlyAccess", "Engine"]) {
      expect(readFileSync(`src/components/sections/${f}.tsx`, "utf8"), f).toMatch(/<section data-clip="[^"]+"/);
    }
    // the pricing page's sections, in every version of each
    for (const f of ["Hero", "Plans", "Compare", "FaqClose"]) {
      const text = readFileSync(`src/components/pricing/${f}.tsx`, "utf8");
      expect(text.match(/<section\b/g)?.length, f).toBeGreaterThan(0);
      expect(text.match(/<section data-clip="[^"]+"/g)?.length, f).toBe(text.match(/<section\b/g)?.length);
    }
    const css = readFileSync("src/app/globals.css", "utf8");
    // padded only while the bar is on the page; the docs have no bar
    expect(css).toMatch(/body:has\(\.tl\) \{\s*padding-bottom: calc\(var\(--tl-h\)/);
  });
});
