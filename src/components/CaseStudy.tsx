import { BrainCircuit, CheckCircle2, Network } from "lucide-react";
import { caseStudies } from "../data/resume";
import { FunnelChart } from "./FunnelChart";

export function CaseStudy() {
  return (
    <section className="section" id="cases">
      <div className="section-heading">
        <p className="eyebrow light">Case Studies</p>
        <h2>两段技术招聘经历，证明 AI 招聘能力的连续性</h2>
      </div>
      <div className="case-list">
        {caseStudies.map((item) => (
          <article className="case-card" key={item.id}>
            <div className="case-card-header">
              <div>
                <h3>{item.title}</h3>
                <p>{item.period}</p>
              </div>
              <div className="case-score">
                <strong>{item.averageCycleDays}天</strong>
                <span>平均招聘周期</span>
              </div>
            </div>
            <div className="tag-list">
              {[...item.scope, ...item.roleTypes].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <FunnelChart steps={item.funnel} />
            <div className="case-columns">
              <div>
                <h4>
                  <CheckCircle2 size={16} /> 交付结果
                </h4>
                <ul>
                  {item.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>
                  <BrainCircuit size={16} /> AI / 数据化介入
                </h4>
                <ul>
                  {item.aiInvolvement.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>
                  <Network size={16} /> 渠道矩阵
                </h4>
                <div className="tag-list compact">
                  {item.channels.map((channel) => (
                    <span key={channel}>{channel}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
