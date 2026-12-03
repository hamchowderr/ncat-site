import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getMDXComponents } from "./mdx";
import defaultMdxComponents from "fumadocs-ui/mdx";

// /llms.txt, /docs/<page>.md and Copy Markdown render each page as Markdown. A docs block that does not call
// asMarkdown() stays as its JSX tag there (<LocalPrompt />), so an AI app never sees the prompt.
const FILES = [
  "src/components/DocHelp.tsx",
  "src/components/DocIndex.tsx",
  "src/components/DocPrompts.tsx",
  "src/components/docs/HostedAppLink.tsx",
  "src/components/docs/MachineTable.tsx",
  "src/components/docs/McpDocs.tsx",
];

/** Each exported function's body, by name, across the docs' block files. */
function bodies() {
  const out = new Map<string, string>();
  for (const file of FILES) {
    const src = readFileSync(file, "utf8");
    const parts = src.split(/\nexport function /).slice(1);
    for (const part of parts) out.set(part.slice(0, part.search(/[(<]/)), part);
  }
  return out;
}

describe("the docs' own blocks", () => {
  it("every block the MDX files can use renders as Markdown for AI", () => {
    const ours = Object.keys(getMDXComponents()).filter((k) => !(k in defaultMdxComponents));
    const found = bodies();
    expect(ours.length).toBeGreaterThan(10);
    for (const name of ours) {
      const body = found.get(name);
      expect(body, `${name} is not in a docs block file`).toBeDefined();
      expect(body, name).toContain("asMarkdown()");
    }
  });

  it("every block used in the docs is one of them", () => {
    const ours = Object.keys(getMDXComponents());
    for (const file of readdirSync("content/docs").filter((f) => f.endsWith(".mdx"))) {
      const used = [...readFileSync(`content/docs/${file}`, "utf8").matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]);
      for (const name of used) expect(ours, `${file}: ${name}`).toContain(name);
    }
  });
});
