# AI HR 线上简历实现计划

> **给 agentic workers 的说明：** 必须使用子技能：推荐使用 `superpowers:subagent-driven-development`，或使用 `superpowers:executing-plans`，按任务逐项执行本计划。步骤使用 checkbox（`- [ ]`）语法，便于跟踪。

**目标：** 在 `/Users/mayiming/Desktop/开发/线上简历` 下构建一份公开版 Web AI HR 简历。

**架构：** 在项目根目录使用 Vite + React + TypeScript 构建单页应用。简历事实保存在结构化数据模块中，通过职责清晰的组件渲染页面，并用轻量 CSS/SVG 构建图表，避免引入重型图表库。

**技术栈：** Vite、React、TypeScript、CSS、lucide-react、GSAP、@gsap/react、Vitest、Testing Library、loop-engineering 项目状态文件。

**2026-07-08 更新：Trionn / GSAP 实现边界**

- 视觉方向升级为 `AI SaaS dark dashboard shell`：首屏用深色 Command Center 抓眼，主体用可读的 Executive Portfolio 承载招聘交付。
- 动效参考 Trionn 的沉浸式深色首屏、SVG 线条绘制、分层进入、滚动揭示和 CTA hover，但只复现交互语言，不复制资产、代码、字体、视频或外链。
- 运行时代码禁止依赖 `trionn.com` 或任何 Trionn 静态资源，避免 403、跨域和版权风险。
- GSAP 动画只作用于本地 DOM / SVG，限制为 `transform`、`opacity`、SVG stroke 和 CSS 变量；必须支持 `prefers-reduced-motion`。
- 子 agent 可并行做动效拆解、数据隐私核对、视觉 QA；实现型改动需按模块分批整合，避免多个 agent 同时改同一文件。

---

## 文件结构

只在以下目录下创建和修改文件：

```text
/Users/mayiming/Desktop/开发/线上简历
```

计划文件：

- `package.json`：npm scripts 和依赖。
- `index.html`：Vite HTML 入口。
- `tsconfig.json`：TypeScript 项目配置。
- `tsconfig.node.json`：Vite 配置使用的 TypeScript 设置。
- `vite.config.ts`：Vite + React + Vitest 配置。
- `src/main.tsx`：React 入口。
- `src/App.tsx`：页面组合。
- `src/styles.css`：全局响应式样式。
- `src/data/resume.ts`：已批准的简历事实和图表数据。
- `src/data/resume.test.ts`：数据计算与内容安全测试。
- `src/components/Hero.tsx`：Command Center 首屏。
- `src/components/SignalField.tsx`：首屏本地 SVG 信号线和节点脉冲。
- `src/components/AnimatedSection.tsx`：GSAP ScrollTrigger 区块进入封装。
- `src/components/Dashboard.tsx`：招聘交付对比区。
- `src/components/FunnelChart.tsx`：可复用漏斗图。
- `src/components/CaseStudy.tsx`：案例详情区。
- `src/components/AIProjects.tsx`：DeerRecall 和 HR agent 区。
- `src/components/Toolchain.tsx`：AI Toolchain 区。
- `src/components/Timeline.tsx`：压缩经历 / 教育时间线。
- `src/components/ContactPanel.tsx`：联系方式展开与复制控件。
- `src/components/SectionNav.tsx`：粘性区块导航。
- `src/components/ContactPanel.test.tsx`：联系方式默认隐藏与展开测试。
- `src/vite-env.d.ts`：Vite 类型声明。
- `docs/superpowers/plans/2026-07-07-ai-hr-resume-implementation.md`：本计划。
- `STATE.md`：每个有意义任务后更新。
- `loop-run-log.md`：追加实现和验证记录。

## 任务 1：项目脚手架

**文件：**

- 创建：`package.json`
- 创建：`index.html`
- 创建：`tsconfig.json`
- 创建：`tsconfig.node.json`
- 创建：`vite.config.ts`
- 创建：`src/vite-env.d.ts`
- 修改：`STATE.md`
- 修改：`loop-run-log.md`

- [ ] **步骤 1：创建 `package.json`**

```json
{
  "name": "ai-hr-online-resume",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc -b && vite build",
    "lint": "tsc -b --pretty false",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@gsap/react": "^2.1.2",
    "@vitejs/plugin-react": "^5.0.0",
    "gsap": "^3.15.0",
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "vite": "^6.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "jsdom": "^25.0.1",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}
```

- [ ] **步骤 2：创建 `index.html`**

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="马一鸣的 AI 型招聘负责人线上简历，展示 AI-native Recruiting Lead 的招聘交付、数据漏斗和 HR 自动化能力。"
    />
    <title>马一鸣 · AI-native Recruiting Lead</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **步骤 3：创建 TypeScript 和 Vite 配置文件**

`tsconfig.json`：

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

`tsconfig.node.json`：

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

`vite.config.ts`：

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: [],
  },
});
```

`src/vite-env.d.ts`：

```ts
/// <reference types="vite/client" />
```

- [ ] **步骤 4：安装依赖**

运行：

```bash
npm install
```

预期：创建 `package-lock.json`，并且 npm 以 code 0 退出。

- [ ] **步骤 5：验证脚手架**

运行：

```bash
npm run lint
npm run build
```

预期：两个命令只因为 `src/main.tsx` 尚不存在而失败。如果因为依赖或配置问题失败，先修复配置再继续。

- [ ] **步骤 6：更新 loop 状态**

向 `loop-run-log.md` 追加：

```markdown
| 2026-07-07 | scaffold | Created Vite/React/TypeScript scaffold files | 0 | pending app source |
```

在 `STATE.md` 的“已完成”中添加：

```markdown
- 已创建前端脚手架元数据和配置。
```

- [ ] **步骤 7：提交**

运行：

```bash
git add package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts src/vite-env.d.ts STATE.md loop-run-log.md
git commit -m "chore: scaffold AI HR resume app"
```

## 任务 2：数据模型和数据测试

**文件：**

- 创建：`src/data/resume.ts`
- 创建：`src/data/resume.test.ts`
- 修改：`STATE.md`
- 修改：`loop-run-log.md`

- [ ] **步骤 1：先写数据测试**

创建 `src/data/resume.test.ts`：

```ts
import { describe, expect, it } from "vitest";
import {
  aiToolchain,
  contact,
  forentxFunnel,
  jianzhiFunnel,
  metrics,
  publicPageText,
} from "./resume";

const forbiddenPublicTerms = ["DeerCall", "DeepSeek", "Manus"];

describe("resume data", () => {
  it("calculates ForentX recruiting metrics from approved data", () => {
    expect(metrics.forentx.totalConversion).toBeCloseTo(57 / 381, 4);
    expect(metrics.forentx.offerToOnboard).toBeCloseTo(57 / 60, 4);
    expect(metrics.forentx.effectiveResumeRate).toBeCloseTo(280 / 381, 4);
    expect(forentxFunnel.map((step) => step.value)).toEqual([381, 280, 261, 60, 57]);
  });

  it("calculates Beijing Jianzhi metrics from approved data", () => {
    expect(metrics.jianzhi.effectiveToOnboard).toBeCloseTo(20 / 357, 4);
    expect(metrics.jianzhi.effectiveResumeRate).toBeCloseTo(357 / 579, 4);
    expect(jianzhiFunnel.map((step) => step.value)).toEqual([579, 357, 150, 31, 20]);
  });

  it("keeps removed tools out of the AI Toolchain", () => {
    expect(aiToolchain).not.toContain("DeepSeek");
    expect(aiToolchain).not.toContain("Manus");
  });

  it("keeps forbidden public terms out of visible page copy", () => {
    for (const term of forbiddenPublicTerms) {
      expect(publicPageText).not.toContain(term);
    }
  });

  it("stores full contact details only in the contact data object", () => {
    expect(contact.email).toContain("@");
    expect(contact.phone).toMatch(/^136/);
    expect(contact.wechat).toBe("timtimtimyeah");
    expect(publicPageText).not.toContain(contact.phone);
    expect(publicPageText).not.toContain(contact.email);
    expect(publicPageText).not.toContain(contact.wechat);
  });
});
```

- [ ] **步骤 2：运行测试，确认失败**

运行：

```bash
npm test
```

预期：失败，因为 `src/data/resume.ts` 还不存在。

- [ ] **步骤 3：创建 `src/data/resume.ts`**

```ts
export type FunnelStep = {
  label: string;
  value: number;
  note: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  period: string;
  scope: string[];
  channels: string[];
  highlights: string[];
  funnel: FunnelStep[];
  averageCycleDays: number;
  efficiencyLift: number;
  aiInvolvement: string[];
};

export const contact = {
  email: "597638162@qq.com",
  phone: "136 9123 2973",
  wechat: "timtimtimyeah",
  github: "https://github.com/timma0812-prog",
};

export const aiToolchain = ["Codex", "Claude Code", "ChatGPT", "Gemini", "OpenClaw"];

export const forentxFunnel: FunnelStep[] = [
  { label: "触达 / 简历池", value: 381, note: "AI、研发、海外岗位候选人池" },
  { label: "有效简历", value: 280, note: "有效简历即初筛通过" },
  { label: "面试", value: 261, note: "结构化推进与跟进" },
  { label: "Offer", value: 60, note: "审批和模板自动化" },
  { label: "入职", value: 57, note: "Offer 到入职 95%" },
];

export const jianzhiFunnel: FunnelStep[] = [
  { label: "触达 / 简历池", value: 579, note: "智能驾驶技术岗位" },
  { label: "有效简历", value: 357, note: "有效简历率约 61.7%" },
  { label: "面试", value: 150, note: "技术评估和业务面试" },
  { label: "Offer", value: 31, note: "技术岗位 Offer" },
  { label: "入职", value: 20, note: "有效简历到入职约 5%" },
];

export const metrics = {
  hero: [
    { value: "77", label: "近两段入职交付" },
    { value: "57", label: "ForentX 入职" },
    { value: "14天", label: "ForentX 平均招聘周期" },
    { value: "70%", label: "HR 工作流提效" },
    { value: "95%", label: "Offer 到入职转化" },
  ],
  forentx: {
    totalConversion: 57 / 381,
    offerToOnboard: 57 / 60,
    effectiveResumeRate: 280 / 381,
  },
  jianzhi: {
    effectiveToOnboard: 20 / 357,
    effectiveResumeRate: 357 / 579,
  },
};

export const caseStudies: CaseStudy[] = [
  {
    id: "forentx",
    title: "ForentX / 一起住好房",
    period: "2025.07 - 2026.07",
    scope: ["AI agent 团队", "PM", "研发", "新媒体运营", "海外团队"],
    channels: ["Boss", "JobsDB", "内推", "GitHub", "抖音", "小红书"],
    highlights: [
      "完成 AI / 研发 / 海外团队多线招聘交付，57 人入职。",
      "搭建 DeerRecall 与 HR agent，把搜索、分析、Offer、入职流程产品化。",
      "平均招聘周期 14 天，HR 工作流提效 70%。",
    ],
    funnel: forentxFunnel,
    averageCycleDays: 14,
    efficiencyLift: 70,
    aiInvolvement: ["简历搜索", "联系方式拉取", "简历分析", "面试分析", "入职自动化", "招聘决策支持"],
  },
  {
    id: "jianzhi",
    title: "北京鉴智机器人",
    period: "2024.12 - 2025.07",
    scope: ["算法工程师", "数据标注", "数据标定", "硬件工程师"],
    channels: ["Boss", "脉脉", "猎聘"],
    highlights: [
      "负责智能驾驶技术岗位招聘，覆盖算法、数据、硬件方向。",
      "357 份有效简历推动 20 人入职，有效简历到入职转化约 5%。",
      "通过简历识别与筛选流程，人工效率提升 30%。",
    ],
    funnel: jianzhiFunnel,
    averageCycleDays: 21,
    efficiencyLift: 30,
    aiInvolvement: ["简历识别", "简历筛选"],
  },
];

export const aiProjects = [
  {
    name: "DeerRecall",
    description: "AI 招聘工作台，聚焦人才召回、简历搜选、AI 识别与分析，辅助 HR 决策。",
    tags: ["人才召回", "简历分析", "候选人画像"],
  },
  {
    name: "HR agent",
    description: "内部 HR agent，覆盖 Offer 流程、审批字段、邮件模板、AI 助手和入职动作。",
    tags: ["Offer 自动化", "审批字段", "入职流程"],
  },
];

export const timeline = [
  { label: "ForentX / 一起住好房", value: "海外 & 技术招聘负责人", meta: "2025.07 - 2026.07" },
  { label: "北京鉴智机器人", value: "HRBP", meta: "2024.12 - 2025.07" },
  { label: "快手 - 可灵 AI", value: "产品实习生 PTA", meta: "2024.06 - 2024.09" },
  { label: "昆士兰大学", value: "BEL 学院 · 专业会计", meta: "2020.02 - 2021.11" },
  { label: "北京大学", value: "光华管理学院 · 市场营销", meta: "2013.09 - 2019.06" },
];

export const publicPageText = [
  "马一鸣 · AI-native Recruiting Lead",
  "AI 型招聘负责人｜技术招聘、海外团队、招聘自动化强交付",
  "把 AI 嵌入招聘漏斗、候选人评估、Offer 流程与入职自动化，在 AI / 研发 / 海外岗位中完成可量化交付。",
  ...metrics.hero.map((item) => `${item.value} ${item.label}`),
  ...caseStudies.flatMap((item) => [item.title, item.period, ...item.scope, ...item.channels, ...item.highlights, ...item.aiInvolvement]),
  ...aiProjects.flatMap((item) => [item.name, item.description, ...item.tags]),
  ...aiToolchain,
  ...timeline.flatMap((item) => [item.label, item.value, item.meta]),
].join(" ");
```

- [ ] **步骤 4：运行数据测试**

运行：

```bash
npm test
```

预期：通过。

- [ ] **步骤 5：提交**

运行：

```bash
git add src/data/resume.ts src/data/resume.test.ts STATE.md loop-run-log.md
git commit -m "test: add approved resume data model"
```

## 任务 3：应用外壳和首屏

**文件：**

- 创建：`src/main.tsx`
- 创建：`src/App.tsx`
- 创建：`src/components/Hero.tsx`
- 创建：`src/components/SectionNav.tsx`
- 创建：`src/styles.css`

- [ ] **步骤 1：创建 React 入口**

`src/main.tsx`：

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

- [ ] **步骤 2：创建区块导航**

`src/components/SectionNav.tsx`：

```tsx
import { Github, Mail, Radar } from "lucide-react";
import { contact } from "../data/resume";

const links = [
  { href: "#delivery", label: "Delivery" },
  { href: "#cases", label: "Cases" },
  { href: "#projects", label: "AI Projects" },
  { href: "#toolchain", label: "Toolchain" },
  { href: "#contact", label: "Contact" },
];

export function SectionNav() {
  return (
    <header className="section-nav" aria-label="页面导航">
      <a className="brand-mark" href="#top" aria-label="回到顶部">
        <Radar size={18} />
        <span>AI HR Resume</span>
      </a>
      <nav>
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a className="icon-button" href={contact.github} target="_blank" rel="noreferrer" aria-label="查看 GitHub">
          <Github size={18} />
        </a>
        <a className="icon-button" href="#contact" aria-label="联系我">
          <Mail size={18} />
        </a>
      </div>
    </header>
  );
}
```

- [ ] **步骤 3：创建 Command Center 首屏**

`src/components/Hero.tsx`：

```tsx
import { ArrowDown, Github, Mail, ShieldCheck } from "lucide-react";
import { contact, metrics } from "../data/resume";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI Recruiting Command Center</p>
          <h1>马一鸣 · AI-native Recruiting Lead</h1>
          <p className="hero-subtitle">AI 型招聘负责人｜技术招聘、海外团队、招聘自动化强交付</p>
          <p className="hero-statement">
            把 AI 嵌入招聘漏斗、候选人评估、Offer 流程与入职自动化，在 AI / 研发 / 海外岗位中完成可量化交付。
          </p>
          <div className="hero-actions">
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
              查看 AI 项目
            </a>
          </div>
        </div>
        <div className="hero-panel" aria-label="招聘交付关键指标">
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
        </div>
      </div>
    </section>
  );
}
```

- [ ] **步骤 3a：创建本地信号动效组件**

创建 `src/components/SignalField.tsx`，使用本地 SVG 绘制扫描线、节点、路径和数据脉冲。组件不得引用外部图片、视频、脚本或 `trionn.com` 链接。

- [ ] **步骤 3b：创建 GSAP 滚动封装**

创建 `src/components/AnimatedSection.tsx`，用 `@gsap/react` 和 `ScrollTrigger` 对 section 进行渐入上移。组件必须检测 `prefers-reduced-motion`，禁用动效时直接显示内容。

- [ ] **步骤 4：创建应用组合**

`src/App.tsx`：

```tsx
import { Hero } from "./components/Hero";
import { SectionNav } from "./components/SectionNav";

export function App() {
  return (
    <>
      <SectionNav />
      <main>
        <Hero />
      </main>
    </>
  );
}
```

- [ ] **步骤 5：创建初始 CSS**

创建 `src/styles.css`，包含 Command Center 首屏样式、响应式网格、稳定指标卡片，以及无文本溢出。实现必须包含：

```css
:root {
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #172033;
  background: #f5f8fb;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  background: #f5f8fb;
}

a {
  color: inherit;
  text-decoration: none;
}
```

- [ ] **步骤 6：运行验证**

运行：

```bash
npm run lint
npm run build
```

预期：通过。

- [ ] **步骤 7：提交**

运行：

```bash
git add src/main.tsx src/App.tsx src/components/Hero.tsx src/components/SectionNav.tsx src/styles.css
git commit -m "feat: build command center hero"
```

## 任务 4：Dashboard、漏斗图、案例和项目区

**文件：**

- 创建：`src/components/FunnelChart.tsx`
- 创建：`src/components/Dashboard.tsx`
- 创建：`src/components/CaseStudy.tsx`
- 创建：`src/components/AIProjects.tsx`
- 修改：`src/App.tsx`
- 修改：`src/styles.css`

- [ ] **步骤 1：构建可复用漏斗图**

`src/components/FunnelChart.tsx`：

```tsx
import type { FunnelStep } from "../data/resume";

type FunnelChartProps = {
  steps: FunnelStep[];
  tone: "dark" | "light";
};

export function FunnelChart({ steps, tone }: FunnelChartProps) {
  const max = Math.max(...steps.map((step) => step.value));

  return (
    <div className={`funnel-chart ${tone}`}>
      {steps.map((step) => {
        const width = `${Math.max((step.value / max) * 100, 12)}%`;
        return (
          <div className="funnel-step" key={step.label}>
            <div className="funnel-bar" style={{ width }}>
              <span>{step.label}</span>
              <strong>{step.value}</strong>
            </div>
            <small>{step.note}</small>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **步骤 2：构建 dashboard**

`src/components/Dashboard.tsx`：

```tsx
import { Activity, Clock, Percent, Users } from "lucide-react";
import { caseStudies, metrics } from "../data/resume";
import { FunnelChart } from "./FunnelChart";

export function Dashboard() {
  const forentx = caseStudies[0];
  const jianzhi = caseStudies[1];

  return (
    <section className="section dashboard" id="delivery">
      <div className="section-heading">
        <p className="eyebrow light">Recruiting Delivery Dashboard</p>
        <h2>用数据证明招聘强交付，而不是只展示工具清单</h2>
      </div>
      <div className="dashboard-grid">
        <article className="summary-card">
          <Users size={20} />
          <strong>960</strong>
          <span>近两段触达 / 简历池</span>
        </article>
        <article className="summary-card">
          <Activity size={20} />
          <strong>77</strong>
          <span>近两段入职交付</span>
        </article>
        <article className="summary-card">
          <Clock size={20} />
          <strong>14 / 21 天</strong>
          <span>两段平均招聘周期</span>
        </article>
        <article className="summary-card">
          <Percent size={20} />
          <strong>70% / 30%</strong>
          <span>AI / 数据化提效</span>
        </article>
      </div>
      <div className="comparison-grid">
        <article className="case-preview">
          <h3>{forentx.title}</h3>
          <p>{forentx.period} · ForentX 总转化率 {(metrics.forentx.totalConversion * 100).toFixed(1)}%</p>
          <FunnelChart steps={forentx.funnel} tone="light" />
        </article>
        <article className="case-preview">
          <h3>{jianzhi.title}</h3>
          <p>{jianzhi.period} · 有效简历到入职约 5%</p>
          <FunnelChart steps={jianzhi.funnel} tone="light" />
        </article>
      </div>
    </section>
  );
}
```

- [ ] **步骤 3：构建案例和 AI 项目组件**

`src/components/CaseStudy.tsx`：

```tsx
import { BrainCircuit, CheckCircle2 } from "lucide-react";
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
              {item.scope.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <FunnelChart steps={item.funnel} tone="light" />
            <div className="case-columns">
              <div>
                <h4><CheckCircle2 size={16} /> 交付结果</h4>
                <ul>
                  {item.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4><BrainCircuit size={16} /> AI / 数据化介入</h4>
                <ul>
                  {item.aiInvolvement.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

`src/components/AIProjects.tsx`：

```tsx
import { Bot, Workflow } from "lucide-react";
import { aiProjects } from "../data/resume";

const icons = [Bot, Workflow];

export function AIProjects() {
  return (
    <section className="section projects" id="projects">
      <div className="section-heading">
        <p className="eyebrow light">AI Projects</p>
        <h2>把招聘需求做成可运行的 HR 工作流</h2>
      </div>
      <div className="project-grid">
        {aiProjects.map((project, index) => {
          const Icon = icons[index] ?? Bot;
          return (
            <article className="project-card" key={project.name}>
              <Icon size={24} />
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **步骤 4：将区块接入 `App.tsx`**

```tsx
import { AIProjects } from "./components/AIProjects";
import { CaseStudy } from "./components/CaseStudy";
import { Dashboard } from "./components/Dashboard";
import { Hero } from "./components/Hero";
import { SectionNav } from "./components/SectionNav";

export function App() {
  return (
    <>
      <SectionNav />
      <main>
        <Hero />
        <Dashboard />
        <CaseStudy />
        <AIProjects />
      </main>
    </>
  );
}
```

- [ ] **步骤 5：扩展 CSS**

为以下选择器添加响应式样式：

- `.section`
- `.section-heading`
- `.dashboard-grid`
- `.comparison-grid`
- `.summary-card`
- `.case-preview`
- `.funnel-chart`
- `.case-card`
- `.case-columns`
- `.project-grid`
- `.project-card`
- `.tag-list`

使用固定最小高度和响应式 grid track，避免卡片尺寸不可预测地跳动。

- [ ] **步骤 6：验证**

运行：

```bash
npm test
npm run lint
npm run build
```

预期：通过。

- [ ] **步骤 7：提交**

运行：

```bash
git add src/App.tsx src/components/FunnelChart.tsx src/components/Dashboard.tsx src/components/CaseStudy.tsx src/components/AIProjects.tsx src/styles.css
git commit -m "feat: add recruiting dashboard and case studies"
```

## 任务 5：Toolchain、Timeline、联系方式展开和最终验证

**文件：**

- 创建：`src/components/Toolchain.tsx`
- 创建：`src/components/Timeline.tsx`
- 创建：`src/components/ContactPanel.tsx`
- 创建：`src/components/ContactPanel.test.tsx`
- 修改：`src/App.tsx`
- 修改：`src/styles.css`
- 修改：`STATE.md`
- 修改：`loop-run-log.md`

- [ ] **步骤 1：构建 Toolchain**

`src/components/Toolchain.tsx`：

```tsx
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
```

- [ ] **步骤 2：构建 timeline**

`src/components/Timeline.tsx`：

```tsx
import { GraduationCap, Route } from "lucide-react";
import { timeline } from "../data/resume";

export function Timeline() {
  return (
    <section className="section timeline-section">
      <div className="section-heading">
        <p className="eyebrow light">Timeline</p>
        <h2>AI、技术招聘和海外背景的组合履历</h2>
      </div>
      <div className="timeline">
        {timeline.map((item) => {
          const Icon = item.label.includes("大学") ? GraduationCap : Route;
          return (
            <article className="timeline-item" key={`${item.label}-${item.meta}`}>
              <Icon size={18} />
              <div>
                <h3>{item.label}</h3>
                <p>{item.value}</p>
              </div>
              <span>{item.meta}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **步骤 3：构建联系方式展开**

`src/components/ContactPanel.tsx`：

```tsx
import { Check, Copy, Github, Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { contact } from "../data/resume";

type CopiedKey = "email" | "phone" | "wechat" | null;

export function ContactPanel() {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState<CopiedKey>(null);

  async function copyValue(key: Exclude<CopiedKey, null>, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    window.setTimeout(() => setCopied(null), 1400);
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-card">
        <div>
          <p className="eyebrow light">Contact</p>
          <h2>需要传统简历或面试沟通，可以直接联系</h2>
          <p>公开页面默认隐藏手机号、微信和邮箱。点击后可查看并复制。</p>
        </div>
        <div className="contact-actions">
          <button className="primary-button" type="button" onClick={() => setRevealed((value) => !value)}>
            <Mail size={18} />
            {revealed ? "隐藏联系方式" : "显示联系方式"}
          </button>
          <a className="secondary-button" href={contact.github} target="_blank" rel="noreferrer">
            <Github size={18} />
            GitHub
          </a>
        </div>
        {revealed && (
          <div className="contact-list">
            <button type="button" onClick={() => copyValue("email", contact.email)}>
              <Mail size={18} />
              <span>{contact.email}</span>
              {copied === "email" ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <button type="button" onClick={() => copyValue("phone", contact.phone)}>
              <Phone size={18} />
              <span>{contact.phone}</span>
              {copied === "phone" ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <button type="button" onClick={() => copyValue("wechat", contact.wechat)}>
              <MessageCircle size={18} />
              <span>{contact.wechat}</span>
              {copied === "wechat" ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
```

- [ ] **步骤 3a：先写联系方式组件测试**

创建 `src/components/ContactPanel.test.tsx`，验证：

- 初始渲染时 DOM 不包含邮箱、手机号、微信。
- 点击“显示联系方式”后三者可见。
- 再次点击隐藏后三者不可见。
- 点击复制按钮会调用 mock `navigator.clipboard.writeText`。

- [ ] **步骤 4：将最终区块接入 `App.tsx`**

```tsx
import { AIProjects } from "./components/AIProjects";
import { CaseStudy } from "./components/CaseStudy";
import { ContactPanel } from "./components/ContactPanel";
import { Dashboard } from "./components/Dashboard";
import { Hero } from "./components/Hero";
import { SectionNav } from "./components/SectionNav";
import { Timeline } from "./components/Timeline";
import { Toolchain } from "./components/Toolchain";

export function App() {
  return (
    <>
      <SectionNav />
      <main>
        <Hero />
        <Dashboard />
        <CaseStudy />
        <AIProjects />
        <Toolchain />
        <Timeline />
        <ContactPanel />
      </main>
    </>
  );
}
```

- [ ] **步骤 5：为最终区块扩展 CSS**

为以下选择器添加样式：

- `.toolchain`
- `.tool-list`
- `.capability-grid`
- `.capability-card`
- `.timeline-section`
- `.timeline`
- `.timeline-item`
- `.contact-section`
- `.contact-card`
- `.contact-actions`
- `.contact-list`

确保按钮包含图标和文本，高度稳定，并且在移动端宽度下不溢出。

- [ ] **步骤 6：运行完整自动化验证**

运行：

```bash
npm test
npm run lint
npm run build
rg -n -i "DeerCall|DeepSeek|Manus" src index.html public dist --glob "!**/*.test.*" --glob "!**/__tests__/**" --glob "!node_modules/**"
```

预期：

- `npm test`：通过。
- `npm run lint`：通过。
- `npm run build`：通过。
- `rg`：没有匹配结果。

继续运行：

```bash
rg -n -i "trionn|trionn\\.com|cdn\\.trionn" src index.html public dist package.json package-lock.json vite.config.* --glob "!node_modules/**"
rg -n "597638162@qq\\.com|136[ -]?9123[ -]?2973|timtimtimyeah" src dist --glob "!src/data/resume.ts" --glob "!**/*.test.*"
```

预期：没有匹配结果。禁用词可以出现在测试和文档中，但不能出现在运行时代码、构建产物或初始页面文本中。

- [ ] **步骤 7：运行浏览器验证**

启动本地服务器：

```bash
npm run dev
```

使用浏览器验证：

- 桌面端 viewport。
- 移动端 viewport。
- 联系方式展开交互。
- 导航锚点。

预期：

- 首屏是深色 Command Center 风格。
- 主体是浅色 Executive Portfolio 风格。
- 点击联系方式展开前，原始联系方式不可见。
- 点击后联系方式可见。
- 漏斗数据与设计规格一致。

- [ ] **步骤 8：更新 loop 状态并提交**

向 `loop-run-log.md` 追加：

```markdown
| 2026-07-07 | verification | Ran tests, lint, build, forbidden-term scan, desktop and mobile browser review | 0 | ready for user review |
```

在 `STATE.md` 的“已完成”中添加：

```markdown
- 已实现公开版 AI HR 简历 Web 应用。
- 已验证数据测试、构建、禁用词扫描和浏览器渲染。
```

提交：

```bash
git add src package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts STATE.md loop-run-log.md
git commit -m "feat: complete public AI HR resume"
```

## 自检

- 规格覆盖：
  - A+B 混合视觉方向由任务 3-5 覆盖。
  - ForentX 和北京鉴智机器人图表数据由任务 2 和任务 4 覆盖。
  - 联系方式展开隐私由任务 2 测试和任务 5 组件覆盖。
  - DeerRecall / HR agent 命名由任务 2 数据和禁用词扫描覆盖。
  - 不包含 DeepSeek/Manus 的 AI Toolchain 由任务 2 测试和任务 5 组件覆盖。
  - Trionn 风格动效由 GSAP、本地 SVG 信号场和浏览器截图验证覆盖；运行时外链风险由 `trionn.com` 扫描覆盖。
  - Loop-engineering 状态和约束由现有脚手架与任务状态更新覆盖。
- 占位符扫描：
  - 不存在 TBD/TODO 占位符。
- 类型一致性：
  - `FunnelStep`、`CaseStudy`、`caseStudies`、`metrics`、`aiProjects`、`aiToolchain`、`timeline` 和 `contact` 均在任务 2 中定义，并在后续任务中保持一致使用。
