import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AcademySoon } from "./Academy";

afterEach(() => vi.unstubAllEnvs());

// Chowderr 2026-12-02: no courses yet, only let people know they are coming
describe("Academy page", () => {
  it("says the Academy is coming soon, with no lessons or videos", () => {
    const { container } = render(<AcademySoon />);
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("takewon Academy");
    expect(container.querySelector("video")).toBeNull();
  });

  it("points to the product news sign-up when there is one, and always to the beta", () => {
    vi.stubEnv("NEXT_PUBLIC_NEWS_SIGNUP_URL", "https://app.example.com/api/news");
    const { unmount } = render(<AcademySoon />);
    expect(screen.getByRole("link", { name: "Get news when it opens" })).toHaveAttribute("href", "#news-title");
    expect(screen.getByRole("link", { name: "Join the beta" })).toHaveAttribute("href", "#early");
    unmount();
    vi.stubEnv("NEXT_PUBLIC_NEWS_SIGNUP_URL", "");
    render(<AcademySoon />);
    expect(screen.queryByRole("link", { name: "Get news when it opens" })).toBeNull();
    expect(screen.getByRole("link", { name: "Join the beta" })).toBeInTheDocument();
  });
});
