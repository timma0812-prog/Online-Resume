import { act, render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getPinnedStoryEndDistance, RecruitingMotionStory } from "./RecruitingMotionStory";

describe("RecruitingMotionStory", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders a scroll-driven recruiting story with measurable motion hooks", () => {
    render(<RecruitingMotionStory />);

    const story = screen.getByRole("region", { name: "AI 招聘滚动叙事" });
    expect(story).toHaveClass("motion-story");
    expect(story).toHaveAttribute("data-motion-level", "b");

    const stage = within(story).getByLabelText("招聘交付动态引擎");
    expect(stage).toHaveAttribute("data-motion-pin", "story-stage");
    expect(within(stage).getByLabelText("ForentX 招聘漏斗图")).toBeInTheDocument();
    expect(within(stage).getByText("ForentX 招聘漏斗")).toBeInTheDocument();
    expect(within(stage).getByText("2025.07-2026.07 · 381 触达 -> 57 入职")).toBeInTheDocument();
    expect(within(stage).queryByText("Live Funnel Runtime")).not.toBeInTheDocument();

    for (const value of ["381", "280", "261", "60", "57"]) {
      expect(within(story).getAllByText(value)[0]).toHaveAttribute("data-motion-count", value);
    }

    for (const rate of ["100%", "73.5%", "68.5%", "15.7%", "15.0%"]) {
      expect(within(stage).getByText(rate)).toBeInTheDocument();
    }

    expect(within(story).getAllByRole("listitem")).toHaveLength(4);
    expect(within(story).getByText("从触达到入职，AI 不是装饰，而是贯穿交付链路的操作系统。")).toBeInTheDocument();
  });

  it("keeps funnel counts readable before scroll-triggered count animation runs", async () => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => window.setTimeout(() => callback(0), 0));
    vi.stubGlobal("cancelAnimationFrame", (handle: number) => window.clearTimeout(handle));
    vi.stubGlobal("scrollTo", vi.fn());
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
      }),
    );
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1280 });

    render(<RecruitingMotionStory />);
    await act(async () => {
      await new Promise((resolve) => window.setTimeout(resolve, 25));
    });

    const stage = screen.getByLabelText("招聘交付动态引擎");
    expect(stage.querySelector('[data-motion-count="60"]')).toHaveTextContent("60");
    expect(stage.querySelector('[data-motion-count="57"]')).toHaveTextContent("57");
    expect((stage.querySelector(".motion-funnel-fill") as HTMLElement | null)?.style.width).toBe("100%");
    expect((stage.querySelector(".motion-funnel-fill") as HTMLElement | null)?.style.transform).toBe("");
    expect(within(stage).queryByText("0")).not.toBeInTheDocument();
  });

  it("keeps the pinned story visually contained before the case studies section starts", () => {
    const stylesCss = readFileSync("src/styles.css", "utf8");
    const motionStoryRule = stylesCss.match(/\.motion-story\s*\{(?<body>[^}]+)\}/)?.groups?.body ?? "";
    const motionStoryBackgroundRule = stylesCss.match(/\.motion-story::before\s*\{(?<body>[^}]+)\}/)?.groups?.body ?? "";
    const motionStepRule = stylesCss.match(/\.motion-step\s*\{(?<body>[^}]+)\}/)?.groups?.body ?? "";

    expect(motionStoryRule).toContain("padding-bottom");
    expect(motionStoryRule).toContain("clamp(42px, 5vw, 76px)");
    expect(motionStoryBackgroundRule).toContain("inset: 34px calc(50% - 50vw) 0");
    expect(motionStoryBackgroundRule).not.toContain("height: 86%");
    expect(motionStepRule).not.toContain("min-height: 190px");
  });

  it("releases the pinned story when the right column bottom aligns with the left card", () => {
    const source = readFileSync("src/components/RecruitingMotionStory.tsx", "utf8");

    expect(getPinnedStoryEndDistance(665, 846)).toBe("+=181");
    expect(getPinnedStoryEndDistance(700, 650)).toBe("+=1");
    expect(source).not.toContain('end: "+=1500"');
  });
});
