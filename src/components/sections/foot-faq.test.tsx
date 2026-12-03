import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Faq, FAQ } from "./Faq";
import { Footer } from "./Footer";
import { EarlyAccess } from "./EarlyAccess";
import { CODE_URL, CONTACT_EMAIL, DISCORD_URL, TALKS } from "@/lib/contact";

describe("Footer", () => {
  it("is the mark and motto, four link columns, then the copyright and socials on one bottom line", () => {
    const { container } = render(<Footer />);
    expect(screen.getAllByRole("navigation").map((n) => n.getAttribute("aria-label"))).toEqual(["Product", "Resources", "Company", "Legal"]);
    expect(container).not.toHaveTextContent("demo data");
    const bottom = container.querySelector(".foot-bottom")!;
    expect(bottom.querySelector(".foot-copy")).toHaveTextContent(`© ${new Date().getFullYear()} takewon`);
    expect(bottom.querySelector("ul[aria-label=Community]")).not.toBeNull();
    const legal = Array.from(screen.getByRole("navigation", { name: "Legal" }).querySelectorAll("a")).map((a) => a.textContent);
    expect(legal).toEqual(["Privacy", "Terms", "Licence"]);
  });



  // Chowderr 2026-12-02: only the Discord and GitHub icons, no personal accounts
  it("shows only the Discord and GitHub icons, and no personal accounts", () => {
    const { container } = render(<Footer />);
    const icons = screen.getByRole("list", { name: "Community" });
    expect(Array.from(icons.querySelectorAll("a")).map((a) => a.getAttribute("aria-label"))).toEqual(["Join the takewon Discord", "takewon on GitHub"]);
    expect(screen.getByRole("link", { name: "takewon on GitHub" })).toHaveAttribute("href", CODE_URL);
    expect(icons.querySelectorAll("svg")).toHaveLength(2);
    const hrefs = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href") ?? "");
    expect(hrefs.filter((h) => /instagram\.com|x\.com|twitter\.com|linkedin\.com|hamchowderr(?!\/takewon)/.test(h))).toEqual([]);
  });

  it("ends with the name set huge, hidden from screen readers, rising when it comes into view", () => {
    const { container } = render(<Footer />);
    const word = container.querySelector(".foot-word")!;
    expect(word).toHaveAttribute("aria-hidden", "true");
    expect(word.querySelector(".foot-word-base")).toHaveTextContent(/^takewon$/);
    expect(word.querySelectorAll(".foot-word-base > span")).toHaveLength(7);
    expect(word.parentElement).toBe(container.querySelector("footer"));
  });

  it("links to the takewon Discord with Discord's own mark, beside the socials and under Company", () => {
    render(<Footer />);
    expect(DISCORD_URL).toBe("https://discord.gg/DxSJu4Ypgn");
    const icon = screen.getByRole("link", { name: "Join the takewon Discord" });
    expect(icon).toHaveAttribute("href", DISCORD_URL);
    expect(icon.querySelector("svg")).toHaveAttribute("fill", "#5865F2");
    const company = screen.getByRole("navigation", { name: "Company" });
    const labels = Array.from(company.querySelectorAll("a")).map((a) => a.textContent);
    expect(labels).toEqual(["About", "Support", "Discord", "Contact"]);
    expect(screen.getByRole("link", { name: /^Discord$/ })).toHaveAttribute("href", DISCORD_URL);
  });

  it("has a Contact link that emails the takewon address", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
  });
});

describe("Footer resources", () => {
  // Chowderr 2026-12-02: Docs belong under Resources; Product is only the product's own pages
  it("lists the docs, the questions and the two talks, and keeps Product to the product pages", () => {
    render(<Footer />);
    const product = Array.from(screen.getByRole("navigation", { name: "Product" }).querySelectorAll("a")).map((a) => a.textContent);
    expect(product).toEqual(["Features", "How It Works", "Pricing", "Beta"]);
    const links = Array.from(screen.getByRole("navigation", { name: "Resources" }).querySelectorAll("a"));
    expect(links.map((a) => [a.textContent, a.getAttribute("href")])).toEqual([
      ["Docs", "/docs"],
      ["Use from AI Apps", "/docs/ai-apps"],
      ["Questions", "/#faq"],
      ["Claude Code Creators Summit Talk", TALKS.summit],
      ["The KINN Talk", TALKS.kinn],
    ]);
  });
});

describe("no workshop page", () => {
  it("never links the workshop prep page from the footer or the questions", () => {
    const { container } = render(<><Footer /><Faq /></>);
    expect(container.innerHTML).not.toContain("Y8og6PdvJ3D4y9VjdHRMX1");
    expect(container.innerHTML).not.toMatch(/luma/i);
  });
});

describe("FAQ", () => {
  it("lists every question, the first one open", () => {
    const { container } = render(<Faq />);
    const triggers = Array.from(container.querySelectorAll('[data-slot="accordion-trigger"]'));
    expect(triggers).toHaveLength(FAQ.length);
    expect(triggers.map((t) => t.textContent)).toEqual(FAQ.map((f) => f.q));
    expect(triggers[0]).toHaveAttribute("aria-expanded", "true");
    expect(triggers.slice(1).every((t) => t.getAttribute("aria-expanded") === "false")).toBe(true);
  });

  it("opens an answer when its question is pressed, and closes the one open before", () => {
    render(<Faq />);
    const second = screen.getByRole("button", { name: FAQ[1].q });
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: FAQ[0].q })).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps every closed answer in the page, hidden until its question opens", () => {
    const { container } = render(<Faq />);
    const answers = Array.from(container.querySelectorAll('[data-slot="accordion-content"]'));
    expect(answers).toHaveLength(FAQ.length);
    expect(answers[1]).toHaveAttribute("data-state", "closed");
    expect(answers[1]!.textContent).not.toBe("");
    fireEvent.click(screen.getByRole("button", { name: FAQ[1].q }));
    expect(answers[1]).toHaveAttribute("data-state", "open");
  });

  it("points anything else to the email address, not social messages", () => {
    const { container } = render(<Faq />);
    expect(screen.getByRole("link", { name: CONTACT_EMAIL })).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
    expect(container.querySelector('a[href*="instagram.com"], a[href*="linkedin.com"], a[href*="x.com"]')).toBeNull();
    expect(container).not.toHaveTextContent(/message me/i);
  });

  // Chowderr 2026-11-27: own computer first, a server you own optional; the machine must be on.
  it("answers where takewon runs in one question: your own computer, or a server you own", () => {
    const { container } = render(<Faq />);
    const qs = FAQ.map((f) => f.q);
    expect(qs).toContain("Where does takewon run?");
    expect(qs).not.toContain("Do I have to run my own server?");
    expect(qs).not.toContain("Where does it run?");
    fireEvent.click(screen.getByRole("button", { name: "Where does takewon run?" }));
    const item = screen.getByRole("button", { name: "Where does takewon run?" }).closest('[data-slot="accordion-item"]')!;
    expect(item).toHaveTextContent(/^Where does takewon run\?On your own computer, or on a server you own\./);
    expect(item).toHaveTextContent("Automations run while that computer is on and awake");
    expect(item.querySelector(`a[href="${TALKS.summit}#start"]`)).not.toBeNull();
    expect(container).not.toHaveTextContent(/no server (required|needed)|rented server|always-on/i);
  });
});

describe("Early access close", () => {
  it("offers the email address as the second route, with no social messaging", () => {
    const { container } = render(<EarlyAccess />);
    const link = container.querySelector(".socials a")!;
    expect(link).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
    expect(container.querySelectorAll(".socials a")).toHaveLength(1);
    expect(container).not.toHaveTextContent(/message Chowderr/i);
  });

  it("shows the form's three steps with real answers, and tapping one opens the form with it picked", () => {
    // jsdom has <dialog> but not its methods
    HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    };
    const { container } = render(<EarlyAccess />);
    const steps = container.querySelectorAll(".early-step");
    expect([...steps].map((s) => s.querySelector(".early-step-n")!.textContent)).toEqual(["1 About you", "2 Your content", "3 Last thing"]);
    const seen: unknown[] = [];
    const onPick = (e: Event) => seen.push((e as CustomEvent).detail);
    const onOpen = () => seen.push("open");
    window.addEventListener("early-access:pick", onPick);
    window.addEventListener("early-access:open", onOpen);
    fireEvent.click(screen.getByRole("button", { name: "Livestreams" }));
    fireEvent.click(screen.getByRole("button", { name: "The KINN" }));
    window.removeEventListener("early-access:pick", onPick);
    window.removeEventListener("early-access:open", onOpen);
    expect(seen).toEqual([{ field: "content", value: "streams" }, "open", { field: "source", value: "kinn" }, "open"]);
    expect(container.querySelector("dialog")).toHaveAttribute("open");
    expect(container).not.toHaveTextContent(/no server required/i);
  });

  it("answers how it is a foundation for your own content factory and agent harness", () => {
    const f = FAQ.find((x) => x.q === "Can I build my own content factory on it?")!;
    expect(String(f.a)).toMatch(/content factory|the factory/);
    expect(String(f.a)).toMatch(/agent harness/);
    expect(String(f.a)).toMatch(/no AI used per video/);
    expect(String(f.a)).not.toMatch(/toolkit|open source/i);
  });

  it("says takewon is in a closed beta, not an early access list", () => {
    const out = FAQ.find((x) => x.q === "Is it out yet?")!;
    expect(String(out.a)).toMatch(/closed beta/);
    expect(String(out.a)).not.toMatch(/early access list/);
  });
});

describe("Footer licence links", () => {
  // Chowderr 2026-12-02: the GitHub icon is the code link; no "Code on GitHub" text link, no vulnerability link
  it("reaches the code through the GitHub icon only, and links to the licence page", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "takewon on GitHub" })).toHaveAttribute("href", CODE_URL);
    expect(screen.queryByRole("link", { name: "Code on GitHub" })).toBeNull();
    expect(screen.queryByRole("link", { name: /vulnerability/i })).toBeNull();
    expect(screen.getByRole("link", { name: "Licence" })).toHaveAttribute("href", "/licence");
  });
});

describe("FAQ code answer", () => {
  it("links to the code on GitHub and to the licence page", () => {
    const { container } = render(<Faq />);
    fireEvent.click(screen.getByRole("button", { name: /Can I read and change the code\?/ }));
    const answer = screen.getByRole("button", { name: /Can I read and change the code\?/ }).closest('[data-slot="accordion-item"]')!;
    expect(answer.querySelector(`a[href="${CODE_URL}"]`)).not.toBeNull();
    expect(answer.querySelector('a[href="/licence"]')).not.toBeNull();
  });
});

describe("Is it out yet, on every page", () => {
  it("never answers Not yet while the beta is open", async () => {
    const { PRICING_FAQ } = await import("@/lib/pricing");
    for (const list of [FAQ, PRICING_FAQ]) {
      const a = String(list.find((x) => x.q === "Is it out yet?")!.a);
      expect(a).toMatch(/^Yes, as a closed beta/);
    }
  });
});
