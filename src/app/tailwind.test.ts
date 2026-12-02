import { readFileSync } from "node:fs";
import path from "node:path";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

const file = path.join(__dirname, "tailwind.css");

// Registry blocks use shadcn's names; they must resolve to the site's own tokens.
// Classes used here (scanned from src/): bg-primary text-muted-foreground border-border rounded-lg font-display
describe("tailwind setup", () => {
  it("maps block colour, radius and font names to the site tokens", async () => {
    const { css } = await postcss([tailwind()]).process(readFileSync(file, "utf8"), { from: file });
    const rule = (cls: string) => css.match(new RegExp(`\\.${cls}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
    expect(rule("bg-primary")).toContain("var(--accent)");
    expect(rule("text-muted-foreground")).toContain("var(--mute)");
    expect(rule("border-border")).toContain("var(--line)");
    expect(rule("rounded-lg")).toContain("var(--r)");
    expect(rule("font-display")).toContain("var(--display)");
  });

  it("leaves out Tailwind's reset so existing pages keep their own", async () => {
    const { css } = await postcss([tailwind()]).process(readFileSync(file, "utf8"), { from: file });
    expect(css).not.toMatch(/@layer base\s*\{/);
  });

  it("keeps element defaults in the base layer, so utilities on block markup win over them", () => {
    const globals = readFileSync(path.join(__dirname, "globals.css"), "utf8");
    const base = globals.slice(globals.indexOf("@layer base {"));
    const end = base.indexOf("\n}\n");
    expect(end).toBeGreaterThan(0);
    for (const rule of ["h1,", "p {", "a {", "ul,", "button,", ":focus-visible {"]) {
      expect(base.slice(0, end)).toContain(rule);
    }
    // No element default may sit outside the layer, where it would beat every utility.
    expect(globals.slice(0, globals.indexOf("@layer base {"))).not.toMatch(/^(h1|p|a|ul|button)[ ,{]/m);
  });

  it("lets a later class win in cn()", () => {
    expect(cn("px-2 text-sm", false && "hidden", "px-4")).toBe("text-sm px-4");
  });
});
