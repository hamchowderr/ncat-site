import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TALKS } from "./contact";
import { TALKS_LIST } from "./talks";

/**
 * Chowderr's rule (2026-12-02): the talk pages are his HTML exactly, byte for byte, until he sends a
 * new file. Replacing a talk means replacing its file and its checksum here, nothing else.
 */
const CHECKSUMS: Record<string, string> = {
  summit: "3895979310cef7fc37d8e167659b657513a86d8746324ed0a1297c6f57810ee7",
  kinn: "8ade8a855f0d8c4d6d8b51c0c95f5cdbc1124e7324b1ddcd6684025f35210de2",
};

describe("talks", () => {
  it.each(TALKS_LIST.map((t) => t.id))("serves %s exactly as given", (id) => {
    const file = readFileSync(path.join(process.cwd(), "public", "talks", `${id}.html`));
    expect(createHash("sha256").update(file).digest("hex")).toBe(CHECKSUMS[id]);
  });

  it("links every talk to its page on the site", () => {
    expect(Object.values(TALKS)).toEqual(TALKS_LIST.map((t) => `/talks/${t.id}`));
  });
});
