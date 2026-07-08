import { Activity, Clock, Percent, Users } from "lucide-react";
import { caseStudies, metrics } from "../data/resume";
import { FunnelChart } from "./FunnelChart";

const summary = [
  { icon: Users, value: metrics.combined.touched, label: "近两段触达 / 简历池" },
  { icon: Activity, value: metrics.combined.onboarded, label: "近两段入职交付" },
  { icon: Clock, value: "14 / 21天", label: "两段平均招聘周期" },
  { icon: Percent, value: "70% / 30%", label: "AI / 数据化提效" },
];

export function Dashboard() {
  const forentx = caseStudies[0];
  const jianzhi = caseStudies[1];

  return (
    <section className="section dashboard" id="delivery">
      <div className="section-heading">
        <p className="eyebrow light">Recruiting Delivery Dashboard</p>
        <h2>用数据证明招聘强交付，而不是只展示工具清单</h2>
        <p>两段连续招聘经历覆盖 AI、研发、海外和智能驾驶技术岗位，结果用漏斗、周期和转化率呈现。</p>
      </div>
      <div className="dashboard-grid">
        {summary.map((item) => {
          const Icon = item.icon;
          return (
            <article className="summary-card" key={item.label}>
              <Icon size={20} />
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          );
        })}
      </div>
      <div className="comparison-grid">
        <article className="case-preview">
          <div>
            <h3>{forentx.title}</h3>
            <p>
              {forentx.period} · 总转化率 {(metrics.forentx.totalConversion * 100).toFixed(1)}% · Offer 到入职{" "}
              {(metrics.forentx.offerToOnboard * 100).toFixed(0)}%
            </p>
          </div>
          <FunnelChart steps={forentx.funnel} />
        </article>
        <article className="case-preview">
          <div>
            <h3>{jianzhi.title}</h3>
            <p>
              {jianzhi.period} · 有效简历到入职约 5% · 有效简历率{" "}
              {(metrics.jianzhi.effectiveResumeRate * 100).toFixed(1)}%
            </p>
          </div>
          <FunnelChart steps={jianzhi.funnel} />
        </article>
      </div>
    </section>
  );
}
