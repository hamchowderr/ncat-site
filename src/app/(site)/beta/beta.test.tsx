import { existsSync, readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BetaPage from "./page";
import sitemap from "../../sitemap";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { Footer } from "@/components/sections/Footer";
import { ROADMAP } from "@/components/sections/Beta";

describe("the beta page", () => {
  it("has one heading and the motto, word for word", () => {
    render(<BetaPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Help build takewon.");
    expect(document.body.textContent).toContain("Your content, social media ready.");
  });

  it("has every section in order: the real app, the deal, after you apply, the roadmap, questions, then the form", () => {
    const { container } = render(<BetaPage />);
    const ids = [...container.querySelectorAll("section[id]")].map((s) => s.id);
    expect(ids).toEqual(["now", "deal", "after", "roadmap", "beta-faq", "early"]);
    for (const h of ["What you get", "What I ask", "From application to your first run", "Your content, social media ready.", "Beta questions", "Apply for the Beta"]) {
      expect(screen.getAllByRole("heading", { name: h }).length).toBeGreaterThan(0);
    }
  });

  it("puts the beta form right on the page, where every Join the beta link lands", () => {
    const { container } = render(<BetaPage />);
    const apply = container.querySelector("section#early")!;
    expect(apply.querySelector("form.ea")).not.toBeNull();
    // no pop-up on this page: the form is already here
    expect(container.querySelector("dialog")).toBeNull();
  });

  it("says what happens after applying, ending with the 3-day check-in", () => {
    render(<BetaPage />);
    const steps = within(document.querySelector(".beta-after")! as HTMLElement).getAllByRole("listitem");
    expect(steps.map((s) => s.querySelector("h3")!.textContent)).toEqual([
      "I read your application",
      "You get an invite email",
      "You create your account",
      "A short email on day 3",
    ]);
  });

  it("lists text-to-video, AI dubbing and AI avatars as not planned, and posting last", () => {
    expect(ROADMAP.at(-1)).toMatchObject({ stage: "Not planned", items: ["Text-to-video", "AI dubbing", "AI avatars"] });
    expect(ROADMAP.find((r) => r.stage === "After launch")!.items.at(-1)).toMatch(/Posting.*last/);
  });

  it("says the hosted version is live now, not planned, and paying for it comes at launch", () => {
    const live = ROADMAP.find((r) => r.stage === "Live in the beta")!;
    expect(live.items[0]).toMatch(/hosted for you at app\.takewon\.com/);
    const later = ROADMAP.filter((r) => r.stage !== "Live in the beta").flatMap((r) => r.items);
    expect(later.some((it) => /hosted version, so/i.test(it))).toBe(false);
    expect(ROADMAP.find((r) => r.stage === "At launch")!.note).toMatch(/Prices are announced at launch/);
  });

  it("lists what shipped in the app since the page went up, and sends problems to Get Help", () => {
    const live = ROADMAP.find((r) => r.stage === "Live in the beta")!.items;
    for (const piece of [/virality score/, /J-cuts/, /Effects and edit styles/, /Thumbnails and carousels/, /desktop app/, /Get Help/]) {
      expect(live.some((it) => piece.test(it)), String(piece)).toBe(true);
    }
    render(<BetaPage />);
    expect(screen.getAllByText(/Get Help in the app/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Report a Problem in the app/).length).toBeGreaterThan(0);
  });

  it("states the goal as the motto and explains it in three plain parts", () => {
    render(<BetaPage />);
    const h2 = screen.getByRole("heading", { level: 2, name: "Your content, social media ready." });
    expect(h2).toBeInTheDocument();
    const aims = within(screen.getByRole("list", { name: "What the goal means" })).getAllByRole("listitem");
    expect(aims.map((a) => a.querySelector("h3")!.textContent)).toEqual(["It runs by itself", "No AI bill on every video", "It’s yours"]);
  });

  it("never names the toolkit, Make or Zapier, never says no server required, and invents no price", () => {
    const { container } = render(<BetaPage />);
    const text = container.textContent!;
    expect(text).not.toMatch(/toolkit/i);
    expect(text).not.toMatch(/\bMake\b|Zapier/);
    expect(text).not.toMatch(/no server required/i);
    expect(text).not.toMatch(/[$€£]\s?\d/);
    expect(text).not.toMatch(/Otaku Solutions|chowderr\.dev/i);
  });

  it("shows the real platform logos it makes clips for, floating in the hero and in a moving strip", () => {
    const { container } = render(<BetaPage />);
    const strip = screen.getByRole("img", { name: /Clips made for TikTok, YouTube Shorts, Instagram Reels, LinkedIn, X and Facebook/ });
    expect(strip.querySelectorAll(".beta-chip svg").length).toBe(12);
    const floats = [...container.querySelectorAll<HTMLElement>(".beta-float")].map((f) => f.dataset.platform);
    expect(new Set(floats)).toEqual(new Set(["TikTok", "YouTube", "Instagram", "LinkedIn", "X", "Facebook"]));
  });

  it("uses icons and scroll effects, but never the sparkle icon", () => {
    const { container } = render(<BetaPage />);
    expect(container.querySelectorAll(".beta-icon svg").length).toBeGreaterThanOrEqual(16);
    expect(container.querySelector(".beta-progress")).not.toBeNull();
    expect(container.querySelector(".beta-sticky-list")).not.toBeNull();
    expect(container.querySelector(".beta-hscroll")).not.toBeNull();
    expect(readFileSync("src/components/sections/Beta.tsx", "utf8")).not.toMatch(/Sparkle/);
  });
});

describe("finding the beta page", () => {
  it("is in the sitemap", () => {
    expect(sitemap().map((e) => new URL(e.url).pathname)).toContain("/beta");
  });

  it("is linked from the footer", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Beta" })).toHaveAttribute("href", "/beta");
  });

  it("is linked from the Join the beta section on every other page", () => {
    render(<EarlyAccess />);
    expect(screen.getByRole("link", { name: "What the beta involves" })).toHaveAttribute("href", "/beta");
  });
});

describe("the real app on the beta page", () => {
  it("shows a real recording in the hero and one for every thing testers get on day one", async () => {
    const { SHOWCASE } = await import("@/components/sections/Beta");
    const { container } = render(<BetaPage />);
    expect(container.querySelector(".beta-hero video")).toHaveAttribute("src", "/media/agent-builds.mp4");
    const shown = [...container.querySelectorAll("#now video")].map((v) => v.getAttribute("src"));
    expect(shown).toEqual(SHOWCASE.map((c) => `/media/features/${c.video}.mp4`));
    for (const c of SHOWCASE) expect(existsSync(`public/media/features/${c.video}.mp4`)).toBe(true);
    // every recording says what it shows
    for (const v of container.querySelectorAll("video")) expect(v.getAttribute("aria-label")).toMatch(/^Screen recording: /);
  });

  it("shows the motto on its own line under the heading", () => {
    const { container } = render(<BetaPage />);
    expect(container.querySelector(".beta-motto")).toHaveTextContent(/^Your content, social media ready\.$/);
  });
});

describe("arriving at /beta#early", () => {
  it("jumps to the form once the page has loaded", async () => {
    const { BetaLanding } = await import("@/components/BetaLanding");
    const { render: r } = await import("@testing-library/react");
    window.history.replaceState(null, "", "/beta#early");
    const target = document.createElement("section");
    target.id = "early";
    let jumped = false;
    target.scrollIntoView = () => {
      jumped = true;
    };
    document.body.appendChild(target);
    r(<BetaLanding />);
    if (document.readyState !== "complete") window.dispatchEvent(new Event("load"));
    expect(jumped).toBe(true);
    target.remove();
    window.history.replaceState(null, "", "/");
  });
});
