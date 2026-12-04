import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/sections/Footer";
import { CONTACT_EMAIL, CONTACT_HREF, DISCORD_URL } from "@/lib/contact";
import { DOC_PATHS } from "@/lib/docs";
import sitemap from "../sitemap";

const PAGES = [
  { path: "/privacy", load: () => import("./privacy/page"), title: "Privacy Policy" },
  { path: "/terms", load: () => import("./terms/page"), title: "Terms of Service" },
  { path: "/support", load: () => import("./support/page"), title: "Support" },
  { path: "/licence", load: () => import("./licence/page"), title: "Licence" },
];

describe("the privacy, terms, support and licence pages", () => {
  for (const page of PAGES) {
    it(`${page.path} has its title, a last-updated date, the contact address and its own canonical address`, async () => {
      const mod = await page.load();
      const { container } = render(<mod.default />);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(page.title);
      expect(container.querySelector(".doc-updated time")?.getAttribute("dateTime")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(container).toHaveTextContent(CONTACT_EMAIL);
      expect(mod.metadata.alternates?.canonical).toBe(page.path);
      expect(String(mod.metadata.description).length).toBeGreaterThan(40);
    });
  }

  it("names the company that runs takewon in the privacy policy and terms", async () => {
    for (const load of [() => import("./privacy/page"), () => import("./terms/page")]) {
      const { default: Page } = await load();
      const { container, unmount } = render(<Page />);
      expect(container).toHaveTextContent("Otaku Solutions");
      unmount();
    }
  });

  it("says the support hours and how soon the first reply comes", async () => {
    const { default: Support } = await import("./support/page");
    const { container } = render(<Support />);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toContain("Support hours");
    expect(container).toHaveTextContent("Monday to Friday, 9 AM to 5 PM Pacific time");
    expect(container).toHaveTextContent("first reply within one business day");
  });

  it("says in the privacy policy what takewon reads from Zoom and when it deletes the sign-in", async () => {
    const { default: Privacy } = await import("./privacy/page");
    const { container } = render(<Privacy />);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toContain("Zoom");
    expect(container).toHaveTextContent("the list of your cloud recordings");
    expect(container).toHaveTextContent("delete it when you disconnect in Settings or remove takewon from Zoom");
    expect(container.textContent).not.toMatch(/whole Zoom account/i);
  });

  it("says in the privacy policy what takewon reads from Slack, Discord and Telegram, and that AI answers can be wrong", async () => {
    const { default: Privacy } = await import("./privacy/page");
    const { container } = render(<Privacy />);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toContain("Slack, Discord and Telegram");
    expect(container).toHaveTextContent("receives the messages that mention it");
    expect(container).toHaveTextContent("when you disconnect Slack in Settings or your workspace removes the takewon app");
    expect(container).toHaveTextContent("come from an AI model and can be wrong");
  });

  it("says in the privacy policy what takewon reads from Microsoft Teams, and what it ignores", async () => {
    const { default: Privacy } = await import("./privacy/page");
    const { container } = render(<Privacy />);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toContain("Microsoft Teams and Microsoft 365");
    expect(container).toHaveTextContent("ignores the rest without keeping them");
    expect(container).toHaveTextContent("We keep Microsoft sign-ins encrypted and delete them when you disconnect in Settings");
  });

  it("carries Zoom's domain check on every page", async () => {
    const { readFileSync } = await import("node:fs");
    // the site's pages and the docs both take their metadata from here
    const root = readFileSync("src/lib/root.ts", "utf8");
    expect(root).toContain('other: { "zoom-domain-verification": "ZOOM_verify_ca4e01fef7fb479ca55d952f40f0d783" }');
  });

  it("covers what directories ask a privacy policy to cover", async () => {
    const { default: Privacy } = await import("./privacy/page");
    render(<Privacy />);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    for (const topic of ["What we collect", "AI chat apps", "Who helps us run takewon", "How long we keep it", "Your choices", "Contact"]) {
      expect(headings).toContain(topic);
    }
  });

  it("terms cover site sign-ins, the free Community edition and the ChatGPT plan", async () => {
    const { default: Terms } = await import("./terms/page");
    const { container } = render(<Terms />);
    expect(container).toHaveTextContent("Pasting sign-ins for a site that are not yours to use");
    expect(container).toHaveTextContent("free Community edition: one person per team");
    expect(container).toHaveTextContent("ChatGPT plan uses your own plan");
  });

  it("sends people to Get Help in the app first, with email for when they can't sign in", async () => {
    const { default: Support } = await import("./support/page");
    const { container } = render(<Support />);
    expect(screen.getByRole("heading", { level: 2, name: "Get Help in the app" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get Help" })).toHaveAttribute("href", "https://app.takewon.com/help");
    expect(container).toHaveTextContent("Can't sign in? Email " + CONTACT_EMAIL);
  });

  it("invites people to the takewon Discord with its logo, and keeps email for account and billing", async () => {
    const { default: Support } = await import("./support/page");
    const { container } = render(<Support />);
    const section = screen.getByRole("heading", { level: 2, name: "The takewon Discord" });
    const join = screen.getByRole("link", { name: "Join the takewon Discord" });
    expect(join).toHaveAttribute("href", DISCORD_URL);
    expect(join.querySelector("svg")).toHaveAttribute("fill", "#5865F2");
    const text = section.nextElementSibling?.textContent ?? "";
    expect(text).toMatch(/account or billing go to support@takewon\.com/);
    expect(section.nextElementSibling?.querySelector("a")).toHaveAttribute("href", CONTACT_HREF);
    // email stays the way to reach us
    expect(container).toHaveTextContent("Can't sign in? Email " + CONTACT_EMAIL);
  });

  it("lists what the app keeps today and every service that helps run it", async () => {
    const { default: Privacy } = await import("./privacy/page");
    const { container } = render(<Privacy />);
    const rows = [...container.querySelectorAll("tbody tr td:first-child")].map((td) => td.textContent);
    for (const row of ["Site sign-ins", "Files from this computer", "Product news"]) expect(rows).toContain(row);
    for (const name of ["toSend", "Anthropic", "FluentCRM", "PostHog"]) expect(container).toHaveTextContent(name);
    // chat voice notes and MCP keys were removed from the app
    expect(container).not.toHaveTextContent(/voice note/i);
    expect(container).not.toHaveTextContent(/keys your team made/);
  });



  it("are linked from the footer and listed in the sitemap, with every doc", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Support" })).toHaveAttribute("href", "/support");
    expect(screen.getByRole("link", { name: "Use from AI Apps" })).toHaveAttribute("href", "/ai-apps");
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    for (const path of [...PAGES.map((p) => p.path), ...DOC_PATHS]) expect(paths).toContain(path);
  });








});
