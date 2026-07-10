import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, GitPullRequestArrow, Radar, Sparkles } from "lucide-react";
import { useRef } from "react";
import { caseStudies } from "../data/resume";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const storySteps = [
  {
    icon: Radar,
    label: "01 / Signal Intake",
    title: "多渠道触达进入统一信号池",
    text: "Boss、JobsDB、GitHub、内推和内容平台统一进入候选人信号流。",
    value: "381",
    meta: "ForentX 触达 / 简历池",
  },
  {
    icon: BrainCircuit,
    label: "02 / AI Screening",
    title: "AI 先筛、再给人做判断",
    text: "搜索简历、拉取联系方式、简历分析和候选人画像先由 AI 做结构化处理。",
    value: "280",
    meta: "有效简历即初筛通过",
  },
  {
    icon: GitPullRequestArrow,
    label: "03 / Interview Engine",
    title: "面试流转变成可追踪系统",
    text: "把 AI / 研发 / 海外岗位的面试推进、反馈和决策压进同一条交付链路。",
    value: "261",
    meta: "ForentX 面试推进",
  },
  {
    icon: Sparkles,
    label: "04 / Offer + Onboard",
    title: "Offer 到入职不靠手工催办",
    text: "Offer、审批字段、邮件模板和入职动作自动化，减少候选人流失。",
    value: "57",
    secondaryValue: "60",
    meta: "ForentX 入职 / Offer",
  },
];

const funnelRows = [
  { label: "触达 / 简历池", value: "381", width: "100%", rate: "100%", note: "候选人进入统一信号池" },
  { label: "有效简历 / 初筛通过", value: "280", width: "73.5%", rate: "73.5%", note: "AI 结构化识别与筛选" },
  { label: "面试推进", value: "261", width: "68.5%", rate: "68.5%", note: "技术 / PM / 海外岗位流转" },
  { label: "Offer", value: "60", width: "15.7%", rate: "15.7%", note: "审批、邮件和谈薪动作" },
  { label: "入职", value: "57", width: "15%", rate: "15.0%", note: "总入职转化 15.0% · Offer 到入职 95%" },
];

function reducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

function canRunPinnedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof document !== "undefined" &&
    "IntersectionObserver" in window &&
    typeof window.requestAnimationFrame === "function" &&
    window.innerWidth >= 980 &&
    !reducedMotion()
  );
}

export function getPinnedStoryEndDistance(leftCardHeight: number, rightColumnHeight: number) {
  return `+=${Math.max(1, Math.ceil(rightColumnHeight - leftCardHeight))}`;
}

export function RecruitingMotionStory() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = scope.current;
      if (!section) {
        return;
      }

      const q = gsap.utils.selector(section);
      const revealItems = q(".motion-step, .motion-stage-card, .motion-funnel-row");

      if (!canRunPinnedMotion()) {
        gsap.set(revealItems, { clearProps: "all", opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.set(q(".motion-step"), { opacity: 0.74, y: 18 });
      gsap.set(q(".motion-funnel-row"), { opacity: 0.92, y: 8 });

      const stage = q(".motion-stage")[0];
      const stageCard = q(".motion-stage-card")[0];
      const steps = q(".motion-steps")[0];
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top 96px",
          end: () =>
            getPinnedStoryEndDistance(
              (stageCard ?? stage).getBoundingClientRect().height,
              (steps ?? stage).getBoundingClientRect().height,
            ),
          scrub: 0.8,
          pin: stage,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      funnelRows.forEach((_, index) => {
        timeline.to(q(".motion-funnel-row")[index], { opacity: 1, y: 0, duration: 0.28 }, index * 0.18);
      });

      storySteps.forEach((_, index) => {
        timeline.to(q(".motion-step")[index], { opacity: 1, y: 0, duration: 0.34 }, index * 0.36 + 0.22);
      });

    },
    { scope },
  );

  return (
    <section
      className="section motion-story"
      id="motion-story"
      ref={scope}
      role="region"
      aria-label="AI 招聘滚动叙事"
      data-motion-level="b"
    >
      <div className="section-heading">
        <p className="eyebrow light">Scroll-Driven Recruiting Engine</p>
        <h2>把招聘流程呈现成一个会推进的 AI 交付系统</h2>
        <p>从触达到入职，AI 不是装饰，而是贯穿交付链路的操作系统。</p>
      </div>
      <div className="motion-story-grid">
        <div className="motion-stage" aria-label="招聘交付动态引擎" data-motion-pin="story-stage">
          <div className="motion-stage-card">
            <div className="motion-stage-header">
              <div>
                <span>ForentX 招聘漏斗</span>
                <em>2025.07-2026.07 · 381 触达 -&gt; 57 入职</em>
              </div>
              <strong>{caseStudies[0].averageCycleDays}d cycle</strong>
            </div>
            <div className="motion-funnel-map" aria-label="ForentX 招聘漏斗图">
              {funnelRows.map((row) => (
                <div className="motion-funnel-row" key={row.label}>
                  <div className="motion-funnel-meta">
                    <span>{row.label}</span>
                    <div className="motion-funnel-values">
                      <strong data-motion-count={row.value}>{row.value}</strong>
                      <em>{row.rate}</em>
                    </div>
                  </div>
                  <div className="motion-funnel-track" aria-hidden="true">
                    <i className="motion-funnel-fill" style={{ width: row.width }} />
                  </div>
                  <small>{row.note}</small>
                </div>
              ))}
            </div>
            <div className="motion-stage-metrics">
              <div>
                <strong>60</strong>
                <span>Offers</span>
              </div>
              <div>
                <strong>57</strong>
                <span>Onboarded</span>
              </div>
              <div>
                <strong>70%</strong>
                <span>AI Efficiency Lift</span>
              </div>
            </div>
          </div>
        </div>
        <ol className="motion-steps">
          {storySteps.map((step) => {
            const Icon = step.icon;
            return (
              <li className="motion-step" key={step.label}>
                <Icon size={20} />
                <div>
                  <span>{step.label}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <div className="motion-step-stat">
                    <strong data-motion-count={step.value}>{step.value}</strong>
                    {step.secondaryValue ? <strong data-motion-count={step.secondaryValue}>{step.secondaryValue}</strong> : null}
                    <em>{step.meta}</em>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
