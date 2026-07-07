# AI HR Online Resume Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a public, web-based AI HR resume under `/Users/mayiming/Desktop/开发/线上简历`.

**Architecture:** Use a Vite + React + TypeScript single-page app in the project root. Keep resume facts in structured data modules, render the page through focused components, and build charts with lightweight CSS/SVG instead of a heavy charting library.

**Tech Stack:** Vite, React, TypeScript, CSS, lucide-react, Vitest, Testing Library, loop-engineering project state files.

---

## File Structure

Create and modify only files under:

```text
/Users/mayiming/Desktop/开发/线上简历
```

Planned files:

- `package.json`: npm scripts and dependencies.
- `index.html`: Vite HTML entry.
- `tsconfig.json`: TypeScript project settings.
- `tsconfig.node.json`: TypeScript settings for Vite config.
- `vite.config.ts`: Vite + React + Vitest configuration.
- `src/main.tsx`: React entrypoint.
- `src/App.tsx`: Page composition.
- `src/styles.css`: Global responsive styling.
- `src/data/resume.ts`: Approved resume facts and chart data.
- `src/data/resume.test.ts`: Data calculation and content safety tests.
- `src/components/Hero.tsx`: Command Center hero.
- `src/components/Dashboard.tsx`: Delivery comparison section.
- `src/components/FunnelChart.tsx`: Reusable funnel chart.
- `src/components/CaseStudy.tsx`: Case detail sections.
- `src/components/AIProjects.tsx`: DeerRecall and HR agent section.
- `src/components/Toolchain.tsx`: AI Toolchain section.
- `src/components/Timeline.tsx`: Condensed experience/education timeline.
- `src/components/ContactPanel.tsx`: Contact reveal and copy controls.
- `src/components/SectionNav.tsx`: Sticky section navigation.
- `src/vite-env.d.ts`: Vite type declarations.
- `docs/superpowers/plans/2026-07-07-ai-hr-resume-implementation.md`: This plan.
- `STATE.md`: Update after each meaningful task.
- `loop-run-log.md`: Append implementation and verification entries.

## Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `src/vite-env.d.ts`
- Modify: `STATE.md`
- Modify: `loop-run-log.md`

- [ ] **Step 1: Create `package.json`**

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
    "@vitejs/plugin-react": "^5.0.0",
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

- [ ] **Step 2: Create `index.html`**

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

- [ ] **Step 3: Create TypeScript and Vite config files**

`tsconfig.json`:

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

`tsconfig.node.json`:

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

`vite.config.ts`:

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

`src/vite-env.d.ts`:

```ts
/// <reference types="vite/client" />
```

- [ ] **Step 4: Install dependencies**

Run:

```bash
npm install
```

Expected: `package-lock.json` is created and npm exits with code 0.

- [ ] **Step 5: Verify scaffold**

Run:

```bash
npm run lint
npm run build
```

Expected: both commands fail only because `src/main.tsx` does not exist yet. If they fail for dependency or config reasons, fix the config before moving on.

- [ ] **Step 6: Update loop state**

Append to `loop-run-log.md`:

```markdown
| 2026-07-07 | scaffold | Created Vite/React/TypeScript scaffold files | 0 | pending app source |
```

Update `STATE.md` Completed with:

```markdown
- Created frontend scaffold metadata and configuration.
```

- [ ] **Step 7: Commit**

Run:

```bash
git add package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts src/vite-env.d.ts STATE.md loop-run-log.md
git commit -m "chore: scaffold AI HR resume app"
```

## Task 2: Data Model and Data Tests

**Files:**
- Create: `src/data/resume.ts`
- Create: `src/data/resume.test.ts`
- Modify: `STATE.md`
- Modify: `loop-run-log.md`

- [ ] **Step 1: Write data tests first**

Create `src/data/resume.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
  aiToolchain,
  contact,
  forbiddenPublicTerms,
  forentxFunnel,
  jianzhiFunnel,
  metrics,
  publicPageText,
} from "./resume";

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

- [ ] **Step 2: Run tests to verify failure**

Run:

```bash
npm test
```

Expected: FAIL because `src/data/resume.ts` does not exist.

- [ ] **Step 3: Create `src/data/resume.ts`**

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

export const forbiddenPublicTerms = ["DeerCall", "DeepSeek", "Manus"];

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

- [ ] **Step 4: Run data tests**

Run:

```bash
npm test
```

Expected: PASS.

- [ ] **Step 5: Commit**

Run:

```bash
git add src/data/resume.ts src/data/resume.test.ts STATE.md loop-run-log.md
git commit -m "test: add approved resume data model"
```

## Task 3: App Shell and Hero

**Files:**
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/components/SectionNav.tsx`
- Create: `src/styles.css`

- [ ] **Step 1: Create React entrypoint**

`src/main.tsx`:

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

- [ ] **Step 2: Create section navigation**

`src/components/SectionNav.tsx`:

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

- [ ] **Step 3: Create Command Center hero**

`src/components/Hero.tsx`:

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

- [ ] **Step 4: Create app composition**

`src/App.tsx`:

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

- [ ] **Step 5: Create initial CSS**

Create `src/styles.css` with command-center hero styles, responsive grid, stable metric cards, and no text overflow. The implementation must include:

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

- [ ] **Step 6: Run verification**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 7: Commit**

Run:

```bash
git add src/main.tsx src/App.tsx src/components/Hero.tsx src/components/SectionNav.tsx src/styles.css
git commit -m "feat: build command center hero"
```

## Task 4: Dashboard, Funnels, Cases, and Projects

**Files:**
- Create: `src/components/FunnelChart.tsx`
- Create: `src/components/Dashboard.tsx`
- Create: `src/components/CaseStudy.tsx`
- Create: `src/components/AIProjects.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Build reusable funnel chart**

`src/components/FunnelChart.tsx`:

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

- [ ] **Step 2: Build dashboard**

`src/components/Dashboard.tsx`:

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

- [ ] **Step 3: Build case study and AI projects components**

`src/components/CaseStudy.tsx`:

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

`src/components/AIProjects.tsx`:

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

- [ ] **Step 4: Wire sections into `App.tsx`**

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

- [ ] **Step 5: Extend CSS**

Add responsive styles for:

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

Use fixed minimum heights and responsive grid tracks so cards do not resize unpredictably.

- [ ] **Step 6: Verify**

Run:

```bash
npm test
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 7: Commit**

Run:

```bash
git add src/App.tsx src/components/FunnelChart.tsx src/components/Dashboard.tsx src/components/CaseStudy.tsx src/components/AIProjects.tsx src/styles.css
git commit -m "feat: add recruiting dashboard and case studies"
```

## Task 5: Toolchain, Timeline, Contact Reveal, and Final Verification

**Files:**
- Create: `src/components/Toolchain.tsx`
- Create: `src/components/Timeline.tsx`
- Create: `src/components/ContactPanel.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Modify: `STATE.md`
- Modify: `loop-run-log.md`

- [ ] **Step 1: Build Toolchain**

`src/components/Toolchain.tsx`:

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

- [ ] **Step 2: Build timeline**

`src/components/Timeline.tsx`:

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

- [ ] **Step 3: Build contact reveal**

`src/components/ContactPanel.tsx`:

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

- [ ] **Step 4: Wire final sections into `App.tsx`**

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

- [ ] **Step 5: Extend CSS for final sections**

Add styles for:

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

Ensure buttons have icons and text, stable heights, and no overflow at mobile widths.

- [ ] **Step 6: Run full automated verification**

Run:

```bash
npm test
npm run lint
npm run build
rg -n "DeerCall|DeepSeek|Manus" src index.html
```

Expected:

- `npm test`: PASS.
- `npm run lint`: PASS.
- `npm run build`: PASS.
- `rg`: no matches.

- [ ] **Step 7: Run browser verification**

Run local server:

```bash
npm run dev
```

Use browser verification on:

- Desktop viewport.
- Mobile viewport.
- Contact reveal interaction.
- Navigation anchors.

Expected:

- Hero is dark Command Center style.
- Body is light Executive Portfolio style.
- Raw contact details are not visible before clicking contact reveal.
- Contact details become visible after clicking.
- Funnel data matches the design spec.

- [ ] **Step 8: Update loop state and commit**

Append to `loop-run-log.md`:

```markdown
| 2026-07-07 | verification | Ran tests, lint, build, forbidden-term scan, desktop and mobile browser review | 0 | ready for user review |
```

Update `STATE.md` Completed with:

```markdown
- Implemented public AI HR resume web app.
- Verified data tests, build, forbidden-term scan, and browser rendering.
```

Commit:

```bash
git add src package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts STATE.md loop-run-log.md
git commit -m "feat: complete public AI HR resume"
```

## Self-Review

- Spec coverage:
  - A+B hybrid visual direction is covered by Tasks 3-5.
  - ForentX and Beijing Jianzhi chart data is covered by Task 2 and Task 4.
  - Contact reveal privacy is covered by Task 2 tests and Task 5 component.
  - DeerRecall / HR agent naming is covered by Task 2 data and forbidden-term scan.
  - AI Toolchain without DeepSeek/Manus is covered by Task 2 tests and Task 5 component.
  - Loop-engineering state and constraints are covered by existing scaffold plus Task state updates.
- Placeholder scan:
  - No TBD/TODO placeholders remain.
- Type consistency:
  - `FunnelStep`, `CaseStudy`, `caseStudies`, `metrics`, `aiProjects`, `aiToolchain`, `timeline`, and `contact` names are defined in Task 2 and reused consistently.
