# Hover Lift 动效技能文档

## 触发条件

当用户要求类似以下效果时，先读取并套用本文件：

- 卡片 hover 后“凸起来一点”“浮起来一点”“更有交互感”。
- KPI 卡片、案例卡片、项目卡片、图表卡片需要鼠标悬停反馈。
- 需要 AI SaaS / dashboard 风格的轻量微交互，但不能破坏 HR 阅读效率。
- 需要 hover 时联动图标、进度条、漏斗条、边框光效或阴影。

不适用于全屏滚动叙事、固定 pinned 区域、强 3D 透视动画，除非用户明确要求。

## 设计原则

- 用 `transform` 做位移，不改 `margin`、`top`、`height`，避免布局跳动。
- 默认上浮距离使用 `translateY(-8px)`，这是明显但不夸张的交互强度。
- 动效时间控制在 `180ms - 260ms`，适合简历、dashboard、HR 可读场景。
- 卡片 hover 时同步增强 `box-shadow`、`border-color` 和浅色高光层。
- 对卡片内关键符号做轻微联动，例如 icon 上浮放大、漏斗条变亮。
- 必须支持 `:focus-within`，保证键盘聚焦时也有相同反馈。
- 必须支持 `prefers-reduced-motion: reduce`，减少动效用户不应被强制播放动画。

## 推荐参数

| 项目 | 默认值 | 说明 |
| --- | --- | --- |
| 上浮距离 | `translateY(-8px)` | 主卡片 hover 的标准位移 |
| 过渡时间 | `220ms` | 既能被感知，又不会拖慢页面 |
| 缓动 | `cubic-bezier(0.2, 0.8, 0.2, 1)` | 干净、偏高级的 dashboard 动效 |
| 边框高亮 | `rgba(20, 184, 166, 0.42)` | 当前项目的 AI teal 主色 |
| 阴影 | `0 30px 78px rgba(15, 23, 42, 0.13)` | 浅色卡片的上浮深度 |
| 圆角 | `8px` | 保持专业工具感，避免过度圆润 |

## 通用 CSS 模板

优先把需要该效果的卡片统一加一个语义类，例如 `.interactive-lift-card`。如果项目已有稳定类名，也可以直接套在现有选择器上。

```css
.interactive-lift-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  transform: translateY(0);
  transition:
    transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 220ms ease,
    box-shadow 220ms ease,
    background-color 220ms ease;
  will-change: transform;
}

.interactive-lift-card::before {
  position: absolute;
  inset: 0;
  z-index: 0;
  content: "";
  pointer-events: none;
  background:
    linear-gradient(135deg, rgba(20, 184, 166, 0.12), transparent 38%),
    radial-gradient(circle at 88% 16%, rgba(99, 102, 241, 0.1), transparent 16rem);
  opacity: 0;
  transition: opacity 220ms ease;
}

.interactive-lift-card > * {
  position: relative;
  z-index: 1;
}

.interactive-lift-card:hover,
.interactive-lift-card:focus-within {
  transform: translateY(-8px);
  border-color: rgba(20, 184, 166, 0.42);
  box-shadow:
    0 30px 78px rgba(15, 23, 42, 0.13),
    0 0 0 1px rgba(20, 184, 166, 0.08);
}

.interactive-lift-card:hover::before,
.interactive-lift-card:focus-within::before {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .interactive-lift-card {
    transform: none !important;
    transition-duration: 0.001ms !important;
  }
}
```

## 本项目落地模式

当前线上简历的 Dashboard 模块使用以下目标类：

- `.summary-card`：4 张 KPI 卡片。
- `.case-preview`：2 张招聘漏斗案例预览卡片。
- `.summary-card svg`：KPI 图标联动。
- `.case-preview .funnel-bar`：招聘漏斗条联动。

核心实现应包含：

```css
.summary-card:hover,
.summary-card:focus-within,
.case-preview:hover,
.case-preview:focus-within {
  transform: translateY(-8px);
  border-color: rgba(20, 184, 166, 0.42);
  box-shadow:
    0 30px 78px rgba(15, 23, 42, 0.13),
    0 0 0 1px rgba(20, 184, 166, 0.08);
}

.summary-card:hover svg,
.summary-card:focus-within svg {
  color: #14b8a6;
  transform: translateY(-2px) scale(1.08);
}

.case-preview:hover .funnel-bar,
.case-preview:focus-within .funnel-bar {
  filter: saturate(1.18) brightness(1.03);
  box-shadow: 0 0 14px rgba(20, 184, 166, 0.18);
}
```

## 实施步骤

1. 定位目标模块，不要把 hover 效果误加到 pinned scroll story 或整页容器上。
2. 给目标卡片加统一基础状态：`position: relative`、`isolation: isolate`、`overflow: hidden`、`transform: translateY(0)`。
3. 增加 `::before` 高光层，设置 `pointer-events: none`，避免遮挡按钮或链接。
4. 同时写 `:hover` 和 `:focus-within`。
5. 只用 `transform`、`box-shadow`、`filter` 做动画，避免触发布局重排。
6. 给卡片内图标或图表条增加轻联动，不要让动效抢过招聘交付数据本身。
7. 在 `prefers-reduced-motion` 中关闭位移和过渡。
8. 补一条测试，至少检查目标选择器、hover 选择器和关键参数存在。

## 测试模板

组件测试可以用轻量 CSS 断言，避免把视觉细节写得过死：

```ts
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
```

## 浏览器验证

完成后运行：

```bash
npm test
npm run lint
npm run build
```

需要真实 hover 验证时，用 Playwright 或浏览器 DevTools 读取 computed style。验收信号：

- hover 前：`transform` 为 `matrix(1, 0, 0, 1, 0, 0)` 或 `none`。
- hover 后：`transform` 变为 `matrix(1, 0, 0, 1, 0, -8)`。
- 边框颜色变为 `rgba(20, 184, 166, 0.42)`。
- 图标或漏斗条有对应联动样式。

## 常见错误

- 用 `margin-top` 或 `top` 做上浮，导致布局跳动。
- 上浮距离过大，卡片压到相邻内容，尤其是密集 dashboard。
- 只写 `:hover`，漏掉 `:focus-within`。
- 忘记 `pointer-events: none`，导致高光层挡住内部按钮。
- 整卡片 `scale()` 太大，造成文字发虚或网格错位。
- 给太多元素加 `will-change`，导致性能浪费。
- 忽略 `prefers-reduced-motion`。

## 后续调用方式

后续用户提出相似卡片 hover、浮起、凸起、微交互、卡片高级感需求时：

1. 先读取 `/Users/mayiming/Desktop/开发/线上简历/skills_hover.md`。
2. 复用本文件的参数基线。
3. 按目标模块调整选择器和联动元素。
4. 完成后执行测试、lint、build，并用真实浏览器确认 hover 后 computed style。
