import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider, THEME_KEY, themeBootScript, useTheme } from "@/components/ThemeProvider";

function Probe() {
  const { theme, toggleTheme, isTransitioning } = useTheme();
  return (
    <>
      <button onClick={toggleTheme}>toggle</button>
      <output data-testid="theme">{theme}</output>
      <output data-testid="busy">{String(isTransitioning)}</output>
      <input aria-label="input" />
    </>
  );
}

describe("Hero theme behavior", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    document.documentElement.dataset["theme"] = "dev";
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });
  it("changes halfway through the 600ms transition and blocks repeated toggles", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByText("toggle"));
    fireEvent.click(screen.getByText("toggle"));
    act(() => vi.advanceTimersByTime(299));
    expect(document.documentElement.dataset["theme"]).toBe("dev");
    act(() => vi.advanceTimersByTime(1));
    expect(document.documentElement.dataset["theme"]).toBe("hacker");
    expect(screen.getByTestId("busy")).toHaveTextContent("true");
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByTestId("busy")).toHaveTextContent("false");
    fireEvent.click(screen.getByText("toggle"));
    act(() => vi.advanceTimersByTime(600));
    expect(document.documentElement.dataset["theme"]).toBe("dev");
  });
  it("persists the selected theme and restores it before hydration", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByText("toggle"));
    act(() => vi.advanceTimersByTime(600));
    expect(localStorage.getItem(THEME_KEY)).toBe("hacker");
    document.documentElement.dataset["theme"] = "dev";
    Function(themeBootScript)();
    expect(document.documentElement.dataset["theme"]).toBe("hacker");
  });
  it("limits reduced-motion transitions to 150ms", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      ...original(query),
      matches: true,
    }));
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByText("toggle"));
    act(() => vi.advanceTimersByTime(75));
    expect(document.documentElement.dataset["theme"]).toBe("hacker");
    act(() => vi.advanceTimersByTime(75));
    expect(screen.getByTestId("busy")).toHaveTextContent("false");
  });
  it("ignores the hack easter egg while typing in an input", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    for (const key of "hack") fireEvent.keyDown(screen.getByLabelText("input"), { key });
    act(() => vi.advanceTimersByTime(600));
    expect(document.documentElement.dataset["theme"]).toBe("dev");
    for (const key of "hack") fireEvent.keyDown(window, { key });
    act(() => vi.advanceTimersByTime(600));
    expect(document.documentElement.dataset["theme"]).toBe("hacker");
  });
  it("activates hacker mode with the Konami code", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    for (const key of [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ]) {
      fireEvent.keyDown(window, { key });
    }
    act(() => vi.advanceTimersByTime(600));
    expect(document.documentElement.dataset["theme"]).toBe("hacker");
  });
});
