import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/sections/Footer";
import { CONTACT_EMAIL, CONTACT_HREF, DISCORD_URL, MCP_URL } from "@/lib/contact";
import { HELP_LINE } from "@/components/DocHelp";
import { DOC_GROUPS, DOC_PATHS, LOCAL_PROMPT, SERVER_PROMPT } from "@/lib/docs";
import sitemap from "./sitemap";

const PAGES = [
  { path: "/privacy", load: () => import("./privacy/page"), title: "Privacy Policy" },
  { path: "/terms", load: () => import("./terms/page"), title: "Terms of Service" },
  { path: "/support", load: () => import("./support/page"), title: "Support" },
  { path: "/docs/ai-apps", load: () => import("./docs/ai-apps/page"), title: "Use takewon from AI apps" },
  { path: "/docs", load: () => import("./docs/page"), title: "takewon docs" },
  { path: "/licence", load: () => import("./licence/page"), title: "Licence" },
  { path: "/docs/editions", load: () => import("./docs/editions/page"), title: "Choose how to use takewon" },
  { path: "/docs/requirements", load: () => import("./docs/requirements/page"), title: "What you need" },
  { path: "/docs/install", load: () => import("./docs/install/page"), title: "Install on your own computer" },
  { path: "/docs/install-server", load: () => import("./docs/install-server/page"), title: "Install on a server you own" },
  { path: "/docs/install-with-ai", load: () => import("./docs/install-with-ai/page"), title: "Install with your AI agent" },
  { path: "/docs/zoom", load: () => import("./docs/zoom/page"), title: "Bring in Zoom recordings" },
  { path: "/docs/webhooks", load: () => import("./docs/webhooks/page"), title: "Start automations from other apps" },
  { path: "/docs/updating", load: () => import("./docs/updating/page"), title: "Updating and backups" },
  { path: "/docs/uninstall", load: () => import("./docs/uninstall/page"), title: "Uninstalling" },
  { path: "/docs/help", load: () => import("./docs/help/page"), title: "Getting help" },
];

describe("the privacy, terms, support and docs pages", () => {
  for (const page of PAGES) {
    it(`${page.path} has its title, a last-updated date, the contact address and its own canonical address`, async () => {
      const mod = await page.load();
      const { container } = render(<mod.default />);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(page.title);
      expect(container.querySelector(".doc-updated time")?.getAttribute("dateTime")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (page.path.startsWith("/docs/") && page.path !== "/docs/ai-apps" || page.path === "/docs") {
        expect(container).toHaveTextContent(HELP_LINE);
        expect(container).not.toHaveTextContent(/@takewon\.com/);
        expect(container.querySelector("a[href^='mailto:']")).toBeNull();
      } else {
        expect(container).toHaveTextContent(CONTACT_EMAIL);
      }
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

  it("sends Zoom users to the Zoom page under Integrations and says recordings land in the Library", async () => {
    const { default: Zoom } = await import("./docs/zoom/page");
    const { container } = render(<Zoom />);
    const links = screen.getAllByRole("link", { name: "Settings, Integrations, Zoom" });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link.getAttribute("href")).toMatch(/\/settings\/integrations\/zoom$/);
    expect(container).toHaveTextContent("Past Recordings");
    expect(container).toHaveTextContent("Library");
    expect(container).not.toHaveTextContent("Uploads");
  });

  it("says in the privacy policy what takewon reads from Zoom and when it deletes the sign-in", async () => {
    const { default: Privacy } = await import("./privacy/page");
    const { container } = render(<Privacy />);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toContain("Zoom");
    expect(container).toHaveTextContent("the list of your cloud recordings");
    expect(container).toHaveTextContent("delete it when you disconnect in Settings or remove takewon from Zoom");
  });

  it("carries Zoom's domain check on every page", async () => {
    const { readFileSync } = await import("node:fs");
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    expect(layout).toContain('other: { "zoom-domain-verification": "ZOOM_verify_ca4e01fef7fb479ca55d952f40f0d783" }');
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

  it("gives the AI apps the one MCP address and lists every tool", async () => {
    const { default: AiApps } = await import("./docs/ai-apps/page");
    const { container } = render(<AiApps />);
    expect(MCP_URL).toBe("https://mcp.takewon.com/mcp");
    expect(container).toHaveTextContent(MCP_URL);
    expect(container.querySelectorAll(".doc-table tbody tr")).toHaveLength(26);
    // the storyboard, carousel and support tools the app added
    for (const tool of ["Write a storyboard", "Make the storyboard's video", "Draw a carousel", "Ask takewon support"]) {
      expect(container).toHaveTextContent(tool);
    }
    expect(screen.getByRole("link", { name: "Settings, Integrations, AI Apps" })).toHaveAttribute(
      "href",
      "https://app.takewon.com/settings/integrations?tab=ai-apps",
    );
  });

  it("has every app sign in, n8n included, and never asks for an API key", async () => {
    const { default: AiApps } = await import("./docs/ai-apps/page");
    const { container } = render(<AiApps />);
    expect(screen.getByRole("heading", { name: "n8n" })).toBeTruthy();
    expect(container).toHaveTextContent("MCP OAuth2");
    expect(container).toHaveTextContent("There are no API keys");
    expect(container).not.toHaveTextContent(/Bearer|makes one under Settings|need a key/);
  });

  it("are linked from the footer and listed in the sitemap", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Support" })).toHaveAttribute("href", "/support");
    expect(screen.getByRole("link", { name: "Use from AI Apps" })).toHaveAttribute("href", "/docs/ai-apps");
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    for (const page of PAGES) expect(paths).toContain(page.path);
  });

  it("has a page for every doc the index lists, and the index links each one", async () => {
    expect(DOC_PATHS.slice().sort()).toEqual(PAGES.filter((p) => p.path.startsWith("/docs")).map((p) => p.path).sort());
    const { default: Docs } = await import("./docs/page");
    render(<Docs />);
    const listed = [...document.querySelectorAll(".doc-list a")].map((a) => [a.textContent, a.getAttribute("href")]);
    expect(listed).toEqual(DOC_GROUPS.flatMap((g) => g.docs).map((d) => [d.title, d.path]));
  });

  it("no docs page links out to the code repository", async () => {
    for (const page of PAGES.filter((p) => p.path.startsWith("/docs"))) {
      const mod = await page.load();
      const { container, unmount } = render(<mod.default />);
      const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");
      expect(hrefs.filter((h) => h.includes("github.com")), page.path).toEqual([]);
      unmount();
    }
  });

  it("puts your own computer first and a server as optional, and never says no server is needed", async () => {
    for (const load of [() => import("./docs/page"), () => import("./docs/requirements/page"), () => import("./docs/install-server/page")]) {
      const { default: Page } = await load();
      const { container, unmount } = render(<Page />);
      expect(container).toHaveTextContent(/your own computer, or on a server you own/);
      expect(container).toHaveTextContent(/optional/i);
      expect(container).not.toHaveTextContent(/no server (is )?(required|needed)/i);
      unmount();
    }
  });

  it("gives the computer minimum from the self hosting guide", async () => {
    const { default: Page } = await import("./docs/requirements/page");
    render(<Page />);
    const rows = screen.getByRole("table", { name: "The computer it needs" }).querySelectorAll("tbody tr");
    expect([...rows].map((r) => [...r.querySelectorAll("td")].map((td) => td.textContent))).toEqual([
      ["Processor", "4 cores", "8 cores"],
      ["Memory", "8 GB", "16 GB or more"],
      ["Disk", "60 GB SSD free", "100 GB SSD or more"],
    ]);
  });

  it("the AI install page has one prompt for your computer and one for a server, each with a copy button", async () => {
    const { default: Page } = await import("./docs/install-with-ai/page");
    const { container } = render(<Page />);
    const blocks = [...container.querySelectorAll(".doc-code pre")].map((p) => p.textContent);
    expect(blocks).toEqual([LOCAL_PROMPT, SERVER_PROMPT]);
    expect(LOCAL_PROMPT).toMatch(/^Install takewon on this computer/);
    expect(SERVER_PROMPT).toMatch(/^Install takewon on my Linux server/);
    expect(SERVER_PROMPT).toMatch(/over SSH/);
    for (const prompt of [LOCAL_PROMPT, SERVER_PROMPT]) expect(prompt).toMatch(/Never print, echo, log or repeat a secret/);
    expect(screen.getByRole("button", { name: "Copy Prompt for your computer" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copy Prompt for a server" })).toBeTruthy();
  });

  it("the uninstall page warns before deleting data and keeps the bucket", async () => {
    const { default: Page } = await import("./docs/uninstall/page");
    const { container } = render(<Page />);
    expect(screen.getAllByRole("heading", { level: 2 })[0]).toHaveTextContent("Back up first");
    expect(container).toHaveTextContent("down -v");
    expect(container).toHaveTextContent("Files in your storage bucket stay");
  });

  it("the help page says every buyer gets help setting up", async () => {
    const { default: Page } = await import("./docs/help/page");
    const { container } = render(<Page />);
    expect(container).toHaveTextContent("Help is by email. Write to the address in your purchase email");
    expect(screen.getByRole("table", { name: "Common problems" }).querySelectorAll("tbody tr").length).toBeGreaterThan(5);
  });

  it("does not say the agent needs an Anthropic key: Anthropic is the default, OpenAI, Google and a ChatGPT plan work too", async () => {
    const { default: Req } = await import("./docs/requirements/page");
    const req = render(<Req />).container;
    expect(req).toHaveTextContent("Anthropic is the default. An OpenAI or Google key works too.");
    expect(req).toHaveTextContent(/sign in with your ChatGPT plan/);
    expect(req).not.toHaveTextContent("An Anthropic API key.");
    const { default: Server } = await import("./docs/install-server/page");
    const server = render(<Server />).container;
    expect(server).not.toHaveTextContent("an Anthropic key");
    expect(server).toHaveTextContent(/set CHAT_MODEL and that provider.s key/);
  });
});
