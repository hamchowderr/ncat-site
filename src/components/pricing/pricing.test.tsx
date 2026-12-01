import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// the whole page renders many motion pieces; give each test room on a busy machine
vi.setConfig({ testTimeout: 30_000 });
import { CODE_URL } from "@/lib/contact";
import { AGENT_POINTS, AGENT_TITLE, COMPARE, FOUNDING_ENDS_AT, FOUNDING_ENDS_LABEL, FOUNDING_PRICE, GET, HOSTED, HOSTED_PLAN, PRICING_FAQ, ROADMAP, RUNGS, SELF, SELF_PLAN } from "@/lib/pricing";
import { LAB, PricingLab, PricingSections } from "./Lab";

/** Every line the live takewon.com/pricing shows (read 2026-11-28), as it must still read on the new page. */
const LIVE = [
  "Read the code. Run it on your own computer.",
  "After every talk I heard the same thing: creators don’t want to rent one more tool.",
  "you never pay for processing, only for the fine-tuned shell that runs it",
  "Self-hosted",
  "Beta",
  "One-time purchase",
  "takewon and the cohort come together as one purchase.",
  "Join the beta",
  ...SELF,
  "Hosted",
  "Credits",
  "Details coming",
  "Don’t want to run it yourself? We run it for you.",
  "Tell me you’re interested",
  ...HOSTED,
  "social-clips",
  "Free",
  "A smaller version of the idea that you clone and run yourself. A good first step if you are not ready for takewon.",
  "Video editing skills",
  "Price to be announced",
  "A plugin for Claude Code and other agents: cut silences, add captions, reframe to vertical and join clips, right on your computer.",
  "Compared with a typical clipping app",
  "Typical clipping app",
  ...COMPARE.flat(),
  "takewon is in beta, and I’m inviting testers a few at a time.",
];

const norm = (s: string) => s.replace(/\s+/g, " ");

describe("pricing page", () => {
  it("keeps every piece of information the live page has", () => {
    const { container } = render(<PricingSections />);
    const text = norm(container.textContent ?? "");
    for (const line of LIVE) expect(text, line).toContain(norm(line));
    // the beta form and the email route are still there
    expect(container.querySelector("#early")).not.toBeNull();
    expect(screen.getAllByRole("link", { name: "Join the beta" }).length).toBeGreaterThan(0);
  });

  it("after the founding offer ended, shows only the list price and no ended date, never struck through", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(Date.parse(FOUNDING_ENDS_AT) + 60_000);
      const { container } = render(<PricingSections />);
      expect(container.textContent).toContain("$1,500");
      expect(container.textContent).not.toContain(FOUNDING_PRICE);
      // Chowderr 2026-12-01: the ended offer's date is gone from the FAQ and the roadmap
      expect(container.textContent).not.toContain(FOUNDING_ENDS_LABEL);
      expect(container.textContent).not.toContain("What is the founding price?");
      expect(container.querySelector("s, del, strike")).toBeNull();
      for (const el of Array.from(container.querySelectorAll<HTMLElement>("[style]"))) expect(el.style.textDecoration).not.toMatch(/line-through/);
    } finally {
      vi.useRealTimers();
    }
  });

  it("lists what you get with a status on every part", () => {
    render(<PricingSections />);
    const list = screen.getByRole("tablist", { name: "What you get" });
    const tabs = within(list).getAllByRole("tab");
    expect(tabs).toHaveLength(GET.length);
    for (const [i, g] of GET.entries()) {
      expect(tabs[i]).toHaveTextContent(g.title);
      expect(tabs[i]).toHaveTextContent(g.status);
    }
  });

  it("lists every part once: direction B's items, every feature the site shows, and the offer items", () => {
    const titles = GET.map((g) => g.title);
    expect(new Set(titles).size).toBe(titles.length);
    // direction B on the 42 board, which the owner liked
    for (const t of ["Your own copy of takewon", "Unlimited runs, no meter", "One price for your whole team", "Export to your editor", "The full source code", "Setup help by email from Chowderr", "Docs and AI install instructions", "A 4-week group cohort, recorded", "Posting to the networks"])
      expect(titles, t).toContain(t);
    // every feature recording on the home page has its part
    const srcs = GET.map((g) => (g.media.kind === "video" ? g.media.src : ""));
    for (const v of ["templates", "runs", "review", "editors", "brand", "files", "alerts", "schedule", "zoom", "library", "calendar", "moments", "follow", "steps", "mcp"])
      expect(srcs, v).toContain(`/media/features/${v}.mp4`);
    // the offer items from the brief
    for (const t of ["Updates", "A written licence for client work", "A course on takewon, inside and out", "An FFmpeg course", "3 months of Otaku Membership", "Start from a ready-made automation", "Caption style presets", "It runs, or your money back"])
      expect(titles, t).toContain(t);
    // owner 2026-11-28: everything a buyer gets is "Included"; only software features carry Beta or Not built yet
    expect(GET.some((g) => g.status === "[status]")).toBe(false);
    for (const g of GET.filter((x) => x.group !== "What it does" || x.title === "Start from a ready-made automation" || x.title === "Caption style presets"))
      if (!["Your own copy of takewon", "Unlimited runs, no meter", "One price for your whole team"].includes(g.title)) expect(g.status, g.title).toBe("Included");
    expect(GET.find((g) => g.title === "Posting to the networks")!.status).toBe("Not built yet");
    // grouped, and each group shown as a heading in the list
    const { container } = render(<PricingSections />);
    expect(Array.from(container.querySelectorAll(".pr-get-group")).map((e) => e.textContent)).toEqual(["The software", "What it does", "Getting it running", "Learning it", "Guarantee"]);
  });

  it("says your own copy runs through the desktop app, and names brand kits", () => {
    const own = GET.find((g) => g.title === "Your own copy of takewon")!;
    expect(own.text).toContain("desktop app");
    expect(PRICING_FAQ.find((f) => f.q === "Where does it run?")!.a).toContain("desktop app");
    const titles = GET.map((g) => g.title);
    expect(titles).toContain("Brand kits");
    expect(titles).not.toContain("Your brand, set once");
  });

  it("says the engine is free and that we help anyone set it up, beta testers included", () => {
    const { container } = render(<PricingSections />);
    const text = container.textContent ?? "";
    expect(RUNGS.find((r) => r.name === "The editing engine")).toBeDefined();
    expect(text).toMatch(/we help you set it up by email, beta testers included/);
    // the toolkit is named only on /about and in the terms
    expect(text).not.toMatch(/toolkit/i);
    expect(GET.find((g) => g.title === "Help setting up the free engine")!.status).toBe("Included");
  });

  it("offers the free Community edition first, with a link to the code", () => {
    const { container } = render(<PricingSections />);
    expect(RUNGS[0]!.name).toBe("Community edition");
    expect(container.querySelector(`a.pr-rung-link[href="${CODE_URL}"]`)).toHaveTextContent("Get the code on GitHub");
  });

  it("answers where beta testers run it in the owner's words, with no bare No", () => {
    const f = PRICING_FAQ.find((x) => x.q === "Where do beta testers run it?")!;
    expect(f.a).toBe(
      "Beta testers use the hosted edition: we run takewon for them. The free engine behind it is best run on your own computer or a server you own, and we'll help you set it up; during the beta you can use ours. The one-time purchase is a licence key that turns on the paid features in your own copy.",
    );
    expect(f.a).not.toMatch(/^No\b|\bTakewon\b/);
  });

  it("every part of what you get has a real picture, never an empty slot", () => {
    for (const g of GET) expect(["video", "image", "scene", "art"], g.title).toContain(g.media.kind);
  });

  it("puts the roadmap after what you get, in order, with no guessed dates", () => {
    const { container } = render(<PricingSections />);
    const ids = Array.from(container.querySelectorAll("section[aria-labelledby]")).map((e) => e.getAttribute("aria-labelledby"));
    expect(ids.indexOf("road-title")).toBe(ids.indexOf("get-title") + 1);
    expect(ROADMAP.map((r) => r.when)).toEqual(["Now", "Now", "Now", "Next", "Later"]);
    // owner 2026-11-28: hosted exists now; owner 2026-12-01: the page doesn't name its address
    expect(ROADMAP.find((r) => r.id === "hosted")!.when).toBe("Now");
    const text = ROADMAP.map((r) => [r.title, r.text, ...r.items].join(" ")).join(" ");
    expect(text).not.toMatch(/\bTakewon\b/);
    // the only date allowed is the end of the founding price
    const dates = text.replace("Mon Nov 30, 11:59 PM PT", "").match(/\b(Q[1-4]|20\d\d|Jan(uary)?|Feb(ruary)?|Mar(ch)?|Apr(il)?|May|June?|July?|Aug(ust)?|Sep(tember)?|Oct(ober)?|Nov(ember)?|Dec(ember)?|weeks? \d|months?|spring|summer|autumn|fall|winter)\b/i);
    expect(dates).toBeNull();
  });

  it("never ties the purchase to where it runs, and never calls hosted missing or later", () => {
    const bad = /comes with the one-time purchase|no hosted|hosted (version |plan )?(is )?(planned|coming|later|next|not (built|ready) yet)|hosted[^.?!]*\b(planned|not yet)\b/i;
    const { container, unmount } = render(<PricingSections />);
    expect(container.textContent).not.toMatch(bad);
    unmount();
    for (const part of LAB)
      for (const v of part.variants) {
        const r = render(<v.C />);
        expect(r.container.textContent, `${part.id} ${v.name}`).not.toMatch(bad);
        r.unmount();
      }
    expect(JSON.stringify({ ROADMAP, PRICING_FAQ, GET, RUNGS })).not.toMatch(bad);
  });

  it("shows your own agent right after one recording in, with what you control, and says so in the table and the list", () => {
    const { container } = render(<PricingSections />);
    const ids = Array.from(container.querySelectorAll("section[aria-labelledby]")).map((e) => e.getAttribute("aria-labelledby"));
    expect(ids.indexOf("agent-title")).toBe(ids.indexOf("clips-title") + 1);
    const text = norm(container.textContent ?? "");
    expect(text).toContain(AGENT_TITLE);
    for (const p of AGENT_POINTS) expect(text, p.title).toContain(norm(p.text));
    for (const row of ["An agent you own and control", "Add your own skills", "Choose the AI model", "Your own harness"]) {
      const r = COMPARE.find(([k]) => k === row)!;
      expect(r[1]).toBe("No");
      expect(r[2]).toMatch(/^Yes/);
    }
    const g = GET.find((x) => x.title === "Your own agent and skills")!;
    expect([g.group, g.status]).toEqual(["The software", "Included"]);
    expect(text).not.toMatch(/\bTakewon\b/);
  });

  it("answers the buying questions", () => {
    const { container } = render(<PricingSections />);
    for (const f of PRICING_FAQ) expect(norm(container.textContent ?? "")).toContain(norm(f.q));
  });
});

describe("every variant on /pricing/lab", () => {
  for (const part of LAB)
    for (const [i, v] of part.variants.entries())
      it(`${part.title} ${i + 1} (${v.name}) renders, writes takewon lowercase and uses the server wording`, () => {
        const { container } = render(<v.C />);
        const text = container.textContent ?? "";
        expect(text.length).toBeGreaterThan(20);
        expect(text).not.toMatch(/\bTakewon\b/);
        expect(text).not.toMatch(/no server (required|needed)|rented server|server you host|always-on/i);
        for (const el of Array.from(container.querySelectorAll("[aria-label], [alt], [title]")))
          for (const a of ["aria-label", "alt", "title"]) expect(el.getAttribute(a) ?? "").not.toMatch(/\bTakewon\b/);
      });

  it("the plans variants each carry both plans, every tick and both free options", () => {
    for (const v of LAB.find((p) => p.id === "plans")!.variants) {
      const { container, unmount } = render(<v.C />);
      // the tabs variant shows one plan at a time; its other panels are checked through their tabs
      if (v.name === "Tabs") {
        expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual(["Self-hosted", "Hosted", "Free options"]);
        for (const s of SELF) expect(container.textContent).toContain(s);
      } else {
        for (const s of [...SELF, ...HOSTED, SELF_PLAN.desc, HOSTED_PLAN.desc, ...RUNGS.map((r) => r.text)]) expect(container.textContent, `${v.name}: ${s}`).toContain(s);
      }
      unmount();
    }
  });

  it("the comparison variants each carry all eleven rows", () => {
    for (const v of LAB.find((p) => p.id === "compare")!.variants) {
      const { container, unmount } = render(<v.C />);
      for (const [k, them, us] of COMPARE) for (const s of [k, them, us]) expect(container.textContent, `${v.name}: ${s}`).toContain(s);
      unmount();
    }
  });

  it("the lab page has a switcher for every section, the recommended one marked", () => {
    render(<PricingLab />);
    for (const p of LAB) {
      const bar = screen.getByRole("group", { name: `${p.title} variants` });
      expect(within(bar).getAllByRole("button")).toHaveLength(p.variants.length);
      expect(within(bar).getAllByRole("button")[p.pick]).toHaveAttribute("aria-pressed", "true");
    }
  });
});
