import type { FunnelStep } from "../data/resume";

type FunnelChartProps = {
  steps: FunnelStep[];
  tone?: "dark" | "light";
};

export function FunnelChart({ steps, tone = "light" }: FunnelChartProps) {
  const max = Math.max(...steps.map((step) => step.value));

  return (
    <div className={`funnel-chart ${tone}`} aria-label="招聘漏斗图">
      {steps.map((step, index) => {
        const width = `${Math.max((step.value / max) * 100, 12)}%`;
        return (
          <div className="funnel-step" key={step.label}>
            <div className="funnel-meta">
              <span>{step.label}</span>
              <strong>{step.value}</strong>
            </div>
            <div className="funnel-track">
              <div className="funnel-bar" style={{ width }} />
            </div>
            <small>
              {index + 1}. {step.note}
            </small>
          </div>
        );
      })}
    </div>
  );
}
