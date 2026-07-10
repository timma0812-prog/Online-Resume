import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowDown, Github, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useRef } from "react";
import { contact, metrics, workflowSteps } from "../data/resume";
import { SignalField } from "./SignalField";

function reducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) {
        gsap.set(".hero-animate", { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(".hero-animate", {
          opacity: 0,
          y: 26,
          duration: 0.78,
          stagger: 0.08,
        })
        .from(
          ".metric-card",
          {
            opacity: 0,
            y: 20,
            scale: 0.96,
            duration: 0.62,
            stagger: 0.06,
          },
          "-=0.32",
        )
        .from(
          ".signal-path",
          {
            strokeDashoffset: 760,
            duration: 0.9,
            stagger: 0.08,
          },
          "-=0.65",
        );

      const element = scope.current;
      if (!element) {
        return;
      }

      const moveX = gsap.quickTo(".hero-depth-field", "x", { duration: 0.7, ease: "power3.out" });
      const moveY = gsap.quickTo(".hero-depth-field", "y", { duration: 0.7, ease: "power3.out" });
      const rotatePanel = gsap.quickTo(".hero-panel", "rotateY", { duration: 0.7, ease: "power3.out" });

      const onPointerMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        moveX(x * 22);
        moveY(y * 16);
        rotatePanel(x * 3.2);
      };

      element.addEventListener("pointermove", onPointerMove);
      return () => element.removeEventListener("pointermove", onPointerMove);
    },
    { scope },
  );

  return (
    <section className="hero" id="top" ref={scope}>
      <SignalField />
      <div className="hero-depth-field hero-animate" aria-hidden="true">
        <span className="depth-line line-a" />
        <span className="depth-line line-b" />
        <span className="depth-ring ring-a" />
        <span className="depth-ring ring-b" />
        <span className="depth-crosshair" />
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-animate">AI Recruiting Command Center</p>
          <h1 className="hero-animate">
            <span className="hero-name">马一鸣 · Tim</span>
            <span className="hero-role">AI-native Recruiting Lead</span>
          </h1>
          <p className="hero-subtitle hero-animate">AI 型招聘负责人｜技术招聘、海外团队、招聘自动化强交付</p>
          <p className="hero-statement hero-animate">
            把 AI 嵌入招聘漏斗、候选人评估、Offer 流程与入职自动化等 · Vibe Coding重度使用者 · AI / 研发 /
            海外岗位中完成高质量的可量化交付
          </p>
          <div className="workflow-strip hero-animate" aria-label="AI 招聘工作流">
            {workflowSteps.slice(0, 6).map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
          <div className="hero-actions hero-animate">
            <a className="primary-button" href="#contact">
              <Mail size={18} />
              联系我
            </a>
            <a className="secondary-button" href={contact.github} target="_blank" rel="noreferrer">
              <Github size={18} />
              查看 GitHub
            </a>
            <a className="ghost-button" href="#projects">
              <ArrowDown size={18} />
              AI 项目
            </a>
          </div>
        </div>
        <div className="hero-panel hero-animate" aria-label="招聘交付关键指标">
          <div className="panel-header">
            <ShieldCheck size={18} />
            <span>Recruiting Delivery Signal</span>
          </div>
          <div className="hero-metrics">
            {metrics.hero.map((metric) => (
              <div className="metric-card" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
          <div className="agent-note">
            <Sparkles size={17} />
            <span>AI-native funnel operations · candidate intelligence · onboarding automation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
