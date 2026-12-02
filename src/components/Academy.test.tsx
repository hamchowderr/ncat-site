import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AcademyHub, CoursePlayer } from "./Academy";
import { COURSES } from "@/lib/academy";

const first = COURSES[0]!;

afterEach(() => {
  localStorage.clear();
  history.replaceState(null, "", "/");
});

describe("Academy hub", () => {
  it("lists every course with its code, lessons and length, linking to its page", () => {
    render(<AcademyHub />);
    const links = screen.getAllByRole("link").filter((a) => a.getAttribute("href")?.startsWith("/academy/"));
    expect(links.map((a) => a.getAttribute("href"))).toEqual(COURSES.map((c) => `/academy/${c.id}`));
    expect(links[0]).toHaveTextContent(`101${first.title}`);
    expect(links[0]).toHaveTextContent(`${first.lessons.length} lessons`);
  });

  it("shows how far this browser has got in a course", () => {
    localStorage.setItem("takewon-academy-done", JSON.stringify([first.lessons[0]!.slug]));
    render(<AcademyHub />);
    expect(screen.getByRole("link", { name: /Getting Started/ })).toHaveTextContent(`1 of ${first.lessons.length} done`);
  });
});

describe("A course", () => {
  it("plays the first lesson and lists them all", () => {
    const { container } = render(<CoursePlayer course={first} />);
    expect(container.querySelector("video")).toHaveAttribute("src", `/watch/${first.lessons[0]!.slug}.mp4`);
    const list = screen.getByRole("list", { name: `${first.title} lessons` });
    expect(within(list).getAllByRole("button")).toHaveLength(first.lessons.length);
    expect(within(list).getAllByRole("button")[0]).toHaveAttribute("aria-current", "true");
  });

  it("ticks a lesson when it is marked done or finishes playing, and keeps it after a reload", () => {
    const { container, unmount } = render(<CoursePlayer course={first} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark as done" }));
    expect(screen.getByRole("button", { name: /Done/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: `Next: ${first.lessons[1]!.title}` }));
    expect(container.querySelector("video")).toHaveAttribute("src", `/watch/${first.lessons[1]!.slug}.mp4`);
    expect(location.hash).toBe(`#lesson-${first.lessons[1]!.slug}`);
    fireEvent.ended(container.querySelector("video")!);
    expect(screen.getByText(`2 of ${first.lessons.length} lessons done`)).toBeInTheDocument();
    unmount();
    render(<CoursePlayer course={first} />);
    expect(screen.getByText(`2 of ${first.lessons.length} lessons done`)).toBeInTheDocument();
  });

  it("opens the lesson named in the address", async () => {
    history.replaceState(null, "", `#lesson-${first.lessons[2]!.slug}`);
    const { container } = render(<CoursePlayer course={first} />);
    await act(async () => {});
    expect(container.querySelector("video")).toHaveAttribute("src", `/watch/${first.lessons[2]!.slug}.mp4`);
  });

  it("leads from the last lesson to the next course", () => {
    history.replaceState(null, "", `#lesson-${first.lessons.at(-1)!.slug}`);
    render(<CoursePlayer course={first} />);
    expect(screen.getByRole("link", { name: `Next course: ${COURSES[1]!.title}` })).toHaveAttribute("href", `/academy/${COURSES[1]!.id}`);
  });
});
