import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DOC_PATHS, MACHINE } from "@/lib/docs";
import { MCP_CONNECT, MCP_TOOLS } from "@/lib/mcp-tools";
import { MCP_URL } from "@/lib/contact";

// The docs are MDX files in content/docs, rendered by Fumadocs at /docs. These checks read the files;
// e2e/docs.spec.ts checks the rendered pages.
const DIR = join(__dirname, "../../content/docs");
const file = (path: string) => join(DIR, `${path === "/docs" ? "index" : path.replace("/docs/", "")}.mdx`);
const read = (path: string) => readFileSync(file(path), "utf8");
/** Every guide but the help page ends with the shared help part, pulled in by Fumadocs' include. */
const HELP_INCLUDE = "<include>../shared/help.mdx</include>";
const HELP_LINE = "Every buyer gets help setting up and making sure everything runs. Your purchase email includes the address to write to.";
const front = (src: string) => Object.fromEntries([...src.split("---")[1].matchAll(/^(\w+): ?(.*)$/gm)].map((m) => [m[1], m[2].replace(/^"|"$/g, "")]));

describe("the docs", () => {
  it("have one MDX file for every doc the index lists, and no other", () => {
    for (const path of DOC_PATHS) expect(existsSync(file(path)), path).toBe(true);
    const files = readdirSync(DIR).filter((f) => f.endsWith(".mdx")).map((f) => (f === "index.mdx" ? "/docs" : `/docs/${f.replace(".mdx", "")}`));
    expect(files.sort()).toEqual([...DOC_PATHS].sort());
  });

  it("list every guide on the docs home in the sidebar's groups and order", () => {
    const meta = JSON.parse(readFileSync(join(DIR, "meta.json"), "utf8")) as { pages: string[] };
    const home = read("/docs");
    const groups = [...home.matchAll(/^## (.+)$/gm)].map((m) => m[1]).filter((t) => t !== "Help");
    const cards = [...home.matchAll(/<Card title="([^"]+)" href="([^"]+)">/g)].map((m) => [m[1], m[2]]);
    const expected = meta.pages.filter((p) => p !== "index");
    expect(groups).toEqual(expected.filter((p) => p.startsWith("---")).map((p) => p.replace(/---/g, "")));
    expect(cards.map(([, href]) => href)).toEqual(expected.filter((p) => !p.startsWith("---")).map((p) => `/docs/${p}`));
    // each card carries the guide's own title
    for (const [title, href] of cards) expect(front(read(href)).title, href).toBe(title);
  });

  it("use only Markdown and Fumadocs' own components, no blocks of our own", () => {
    const fumadocs = ["Cards", "Card"];
    for (const path of DOC_PATHS) {
      const tags = [...read(path).matchAll(/<([A-Z]\w*)/g)].map((m) => m[1]);
      for (const tag of tags) expect(fumadocs, `${path}: <${tag}>`).toContain(tag);
    }
  });

  for (const path of DOC_PATHS) {
    it(`${path} has a title, a lead, a description for search engines and a last-updated date`, () => {
      const f = front(read(path));
      expect(f.title?.length, path).toBeGreaterThan(3);
      expect(f.description?.length, path).toBeGreaterThan(30);
      expect(f.metaDescription?.length, path).toBeGreaterThan(40);
      expect(f.updated, path).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  }

  it("end with the help line, never print an email address, and never link to the code repository", () => {
    for (const path of DOC_PATHS) {
      const src = read(path);
      if (path === "/docs/help") expect(front(src).description, path).toContain(HELP_LINE);
      else if (path !== "/docs/ai-apps") expect(src.trimEnd().endsWith(HELP_INCLUDE), path).toBe(true);
      // the AI apps guide names the support address for app problems; the others send buyers to their purchase email
      if (path !== "/docs/ai-apps") expect(src, path).not.toMatch(/@takewon\.com|mailto:/);
      // a clone command may name the repository; a link to it may not
      expect(src, path).not.toMatch(/\]\(https?:\/\/github\.com|href=\{?"https?:\/\/github\.com/);
    }
    expect(readFileSync(join(DIR, "../shared/help.mdx"), "utf8")).toContain(HELP_LINE);
  });

  it("put your own computer first and a server as optional, and never say no server is needed", () => {
    for (const path of ["/docs", "/docs/requirements", "/docs/install-server"]) {
      const src = read(path).replace(/\s+/g, " ");
      expect(src, path).toMatch(/your own computer, or on a server you own/);
      expect(src, path).toMatch(/optional/i);
      expect(src, path).not.toMatch(/no server (is )?(required|needed)/i);
    }
  });

  it("do not say the agent needs an Anthropic key: Anthropic is the default, OpenAI, Google and a ChatGPT plan work too", () => {
    const req = read("/docs/requirements").replace(/\s+/g, " ");
    expect(req).toContain("Anthropic is the default. An OpenAI or Google key works too.");
    expect(req).toMatch(/sign in with your ChatGPT plan/);
    expect(req).not.toContain("An Anthropic API key.");
    const server = read("/docs/install-server").replace(/\s+/g, " ");
    expect(server).not.toContain("an Anthropic key");
    expect(server).toMatch(/set `?CHAT_MODEL`? and that provider.s key/);
  });

  it("give the AI install prompts word for word from the app's guide", () => {
    const prompts = [...read("/docs/install-with-ai").matchAll(/```text title="([^"]+)"\n([\s\S]*?)\n```/g)];
    expect(prompts.map((m) => m[1])).toEqual(["Prompt for your computer", "Prompt for a server"]);
    const [local, server] = prompts.map((m) => m[2]);
    expect(local).toMatch(/^Install takewon on this computer/);
    expect(server).toMatch(/^Install takewon on my Linux server/);
    expect(server).toMatch(/over SSH/);
    for (const prompt of [local, server]) expect(prompt).toMatch(/Never print, echo, log or repeat a secret/);
  });

  it("warn before uninstalling deletes data, and keep the bucket", () => {
    const src = read("/docs/uninstall");
    expect(src.match(/^## .*/m)?.[0]).toContain("Back up first");
    expect(src).toContain("down -v");
    expect(front(src).description).toContain("Files in your storage bucket stay");
  });

  it("compare the free Community edition with the licence key, row by row", () => {
    const rows = read("/docs/editions").split("\n").filter((l) => l.startsWith("|")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
    expect(rows).toContainEqual(["People per team", "One", "As many as you like"]);
    expect(rows).toContainEqual(["Client review", "No", "Yes"]);
    expect(read("/docs/editions")).toContain("](/licence)");
  });

  it("keep the computer table the same as the install page's", () => {
    const req = read("/docs/requirements");
    for (const row of MACHINE) expect(req).toMatch(new RegExp(`\\| ${row.part} +\\| ${row.smallest} +\\| ${row.team} +\\|`));
  });

  it("list every app's connect steps and every tool the AI apps page lists", () => {
    const ai = read("/docs/ai-apps");
    expect(ai).toContain(`\`${MCP_URL}\``);
    for (const c of MCP_CONNECT) {
      expect(ai).toContain(`### ${c.app}`);
      for (const st of c.steps) expect(ai, c.app).toContain(st);
    }
    for (const t of MCP_TOOLS) for (const [name, what] of t.items) expect(ai, name).toMatch(new RegExp(`\\| ${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} +\\| ${what.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} +\\|`));
  });
});
