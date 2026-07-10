import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Dashboard } from "./Dashboard";

describe("Dashboard", () => {
  it("renders delivery cards with hover lift affordances", () => {
    render(<Dashboard />);

    expect(screen.getByText("Recruiting Delivery Dashboard")).toBeInTheDocument();
    expect(document.querySelectorAll(".summary-card")).toHaveLength(4);
    expect(document.querySelectorAll(".case-preview")).toHaveLength(2);

    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain(".summary-card:hover");
    expect(css).toContain(".case-preview:hover");
    expect(css).toContain("translateY(-8px)");
    expect(css).toContain(".case-preview:hover .funnel-bar");
  });
});
