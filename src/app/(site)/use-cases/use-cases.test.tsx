import { existsSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CASES, CASE_JOBS } from "@/components/sections/use-case-data";
import { UseCaseHub, UseCasePage, caseJobs } from "@/components/sections/UseCasePage";
import { generateStaticParams } from "./[id]/page";

vi.mock("next/navigation", () => ({ usePathname: () => "/use-cases/creators", useRouter: () => ({ push: () => {} }), useSearchParams: () => new URLSearchParams() }));

// Chowderr 2026-12-02: one page per group, laid out like n8n's team pages, real recordings and numbers only
describe("Use-case pages", () => {
  it("has a page for every group the homepage shows", () => {
    expect(generateStaticParams().map((p) => p.id)).toEqual(CASES.map((c) => c.id));
  });

  it("shows only real screen recordings, four per group, each with its own description", () => {
    for (const c of CASES) {
      const jobs = caseJobs(c.id);
      expect(jobs, c.id).toHaveLength(4);
      expect(new Set(CASE_JOBS[c.id]).size, c.id).toBe(4);
      for (const j of jobs) {
        expect(existsSync(`public/media/features/${j.video}.mp4`), j.video).toBe(true);
        expect(j.alt, j.video).toMatch(/^Screen recording:/);
        expect(j.title.length, j.video).toBeGreaterThan(0);
      }
    }
  });

  it.each(CASES.map((c) => [c.tab, c.id]))("%s: headline, what comes out, the steps, questions, other groups and the beta form", (_, id) => {
    const c = CASES.find((x) => x.id === id)!;
    const { container } = render(<UseCasePage id={id} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(c.title);
    expect(within(screen.getByRole("list", { name: "What comes out" })).getAllByRole("listitem")).toHaveLength(c.outputs.length);
    expect(container.querySelectorAll(".uc-job video")).toHaveLength(4);
    expect(container).toHaveTextContent(c.without);
    expect(container.querySelectorAll(".faq [data-slot=accordion-item]")).toHaveLength(3);
    const more = container.querySelectorAll(".uc-more a");
    expect([...more].map((a) => a.getAttribute("href"))).toEqual(CASES.filter((x) => x.id !== id).map((x) => `/use-cases/${x.id}`));
    expect(container.querySelector("#early")).not.toBeNull();
    // every section names its clip for the timeline bar
    for (const s of container.querySelectorAll("section")) expect(s.getAttribute("data-clip"), s.className).toBeTruthy();
    // no made-up results: no percentages or "hours saved"
    expect(container.textContent).not.toMatch(/\d+\s?%|hours? saved|\bx faster\b/i);
  });

  it("the hub lists every group", () => {
    render(<UseCaseHub />);
    const links = screen.getAllByRole("link").filter((a) => a.getAttribute("href")?.startsWith("/use-cases/"));
    expect(links.map((a) => a.getAttribute("href"))).toEqual(CASES.map((c) => `/use-cases/${c.id}`));
  });
});
