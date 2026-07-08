import { Code2, DatabaseZap, GitBranch, Sparkles } from "lucide-react";
import { aiToolchain } from "../data/resume";

const capabilities = [
  { icon: Code2, title: "Vibe Coding", text: "把 HR 需求快速转成可验证的页面、流程和自动化工具。" },
  { icon: GitBranch, title: "Agent Workflow", text: "拆解任务、定义字段、设计审批流和人机协作节点。" },
  { icon: DatabaseZap, title: "Data Thinking", text: "用漏斗、转化率、周期和渠道质量驱动招聘决策。" },
  { icon: Sparkles, title: "HR Automation", text: "把 Offer、入职、SOP 和文档生成变成可复用流程。" },
];

export function Toolchain() {
  return (
    <section className="section toolchain" id="toolchain">
      <div className="section-heading">
        <p className="eyebrow light">AI Toolchain</p>
        <h2>AI 是交付系统的一部分，不是简历里的工具清单</h2>
      </div>
      <div className="tool-list" aria-label="AI 工具链">
        {aiToolchain.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
        <span>200M+ tokens/day</span>
      </div>
      <div className="capability-grid">
        {capabilities.map((item) => {
          const Icon = item.icon;
          return (
            <article className="capability-card" key={item.title}>
              <Icon size={20} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
