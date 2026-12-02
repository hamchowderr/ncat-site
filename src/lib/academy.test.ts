// @vitest-environment jsdom
import { existsSync, readdirSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { COURSES, courseById, lengthOf, readDone, writeDone } from "./academy";

const lessons = COURSES.flatMap((c) => c.lessons);

// Chowderr 2026-12-02: an Academy like n8n's, lessons that teach how takewon works
describe("Academy courses", () => {
  it("uses every explainer video once, and each one exists", () => {
    const videos = readdirSync("public/watch").filter((f) => f.endsWith(".mp4")).map((f) => f.replace(/\.mp4$/, ""));
    expect(lessons.map((l) => l.slug).sort()).toEqual(videos.sort());
    for (const l of lessons) expect(existsSync(`public/watch/${l.slug}.mp4`), l.slug).toBe(true);
  });

  it("numbers courses in order with unique ids, each with a line and lessons", () => {
    expect(COURSES.map((c) => c.code)).toEqual(["101", "102", "103", "104", "201", "202"]);
    expect(new Set(COURSES.map((c) => c.id)).size).toBe(COURSES.length);
    for (const c of COURSES) {
      expect(c.line.length).toBeGreaterThan(10);
      expect(c.lessons.length).toBeGreaterThan(0);
      expect(courseById(c.id)).toBe(c);
    }
  });

  it("gives every lesson a sentence, and never names the toolkit or a made-up count", () => {
    for (const l of lessons) {
      expect(l.line, l.slug).toMatch(/\.$/);
      expect(l.line, l.slug).not.toMatch(/toolkit/i);
      expect(l.line, l.slug).not.toMatch(/\d/);
      expect(l.seconds).toBeGreaterThan(0);
    }
  });

  it("shows lengths as minutes and seconds", () => {
    expect(lengthOf(96)).toBe("1:36");
    expect(lengthOf(52)).toBe("0:52");
  });
});

describe("Academy progress", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("keeps finished lessons in this browser", () => {
    writeDone(new Set(["25-home", "22-chains"]));
    expect([...readDone()].sort()).toEqual(["22-chains", "25-home"]);
  });

  it("ignores broken saved data and blocked storage", () => {
    localStorage.setItem("takewon-academy-done", "{not json");
    expect(readDone().size).toBe(0);
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(readDone().size).toBe(0);
    expect(() => writeDone(new Set(["25-home"]))).not.toThrow();
  });
});
