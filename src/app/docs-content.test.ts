import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HELP_LINE } from "@/components/DocHelp";
import { DOC_GROUPS, DOC_PATHS, LOCAL_PROMPT, SERVER_PROMPT } from "@/lib/docs";

// The docs are MDX files in content/docs, rendered by Fumadocs at /docs. These checks read the files;
// e2e/docs.spec.ts checks the rendered pages.
const DIR = join(__dirname, "../../content/docs");
const file = (path: string) => join(DIR, `${path === "/docs" ? "index" : path.replace("/docs/", "")}.mdx`);
const read = (path: string) => readFileSync(file(path), "utf8");
const front = (src: string) => Object.fromEntries([...src.split("---")[1].matchAll(/^(\w+): ?(.*)$/gm)].map((m) => [m[1], m[2].replace(/^"|"$/g, "")]));

describe("the docs", () => {
  it("have one MDX file for every doc the index lists, and no other", () => {
    for (const path of DOC_PATHS) expect(existsSync(file(path)), path).toBe(true);
    const files = readdirSync(DIR).filter((f) => f.endsWith(".mdx")).map((f) => (f === "index.mdx" ? "/docs" : `/docs/${f.replace(".mdx", "")}`));
    expect(files.sort()).toEqual([...DOC_PATHS].sort());
  });

  it("list the docs in the sidebar in the same groups and order as the index", () => {
    const meta = JSON.parse(readFileSync(join(DIR, "meta.json"), "utf8")) as { pages: string[] };
    const expected = ["index", ...DOC_GROUPS.flatMap((g) => [`---${g.title}---`, ...g.docs.map((d) => d.path.replace("/docs/", ""))])];
    expect(meta.pages).toEqual(expected);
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
      else if (path !== "/docs/ai-apps") expect(src.trimEnd().endsWith("<DocHelp />"), path).toBe(true);
      expect(src, path).not.toMatch(/@takewon\.com|mailto:/);
      // a clone command may name the repository; a link to it may not
      expect(src, path).not.toMatch(/\]\(https?:\/\/github\.com|href=\{?"https?:\/\/github\.com/);
    }
    expect(HELP_LINE).toMatch(/purchase email/);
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
    expect(read("/docs/install-with-ai")).toMatch(/<LocalPrompt \/>[\s\S]*<ServerPrompt \/>/);
    expect(LOCAL_PROMPT).toMatch(/^Install takewon on this computer/);
    expect(SERVER_PROMPT).toMatch(/^Install takewon on my Linux server/);
    expect(SERVER_PROMPT).toMatch(/over SSH/);
    for (const prompt of [LOCAL_PROMPT, SERVER_PROMPT]) expect(prompt).toMatch(/Never print, echo, log or repeat a secret/);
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
});
