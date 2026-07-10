import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { jianzhiFunnel } from "../data/resume";
import { FunnelChart } from "./FunnelChart";

describe("FunnelChart", () => {
  it("keeps small funnel values visually proportional instead of clamping them to equal widths", () => {
    const { container } = render(<FunnelChart steps={jianzhiFunnel} />);
    const bars = [...container.querySelectorAll<HTMLElement>(".funnel-bar")];

    const offerWidth = Number.parseFloat(bars[3].style.width);
    const onboardWidth = Number.parseFloat(bars[4].style.width);

    expect(offerWidth).toBeGreaterThan(onboardWidth);
    expect(offerWidth).toBeCloseTo((31 / 579) * 100, 2);
    expect(onboardWidth).toBeCloseTo((20 / 579) * 100, 2);
  });
});
