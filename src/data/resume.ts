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
  roleTypes: string[];
  keyRoles: string[];
  channels: string[];
  highlights: string[];
  funnel: FunnelStep[];
  averageCycleDays: number;
  efficiencyLift: number;
  aiInvolvement: string[];
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
};

export type AIProject = {
  name: string;
  description: string;
  tags: string[];
  screenshot: ProjectScreenshot;
};

const joinContact = (parts: string[], separator = "") => parts.join(separator);

export const contact = {
  email: joinContact(["597638162", "qq.com"], "@"),
  phone: joinContact(["136", "9123", "2973"], " "),
  wechat: joinContact(["timtim", "timyeah"]),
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
  combined: {
    touched: 381 + 579,
    onboarded: 57 + 20,
    offers: 60 + 31,
  },
};

export const caseStudies: CaseStudy[] = [
  {
    id: "forentx",
    title: "ForentX / 一起住好房",
    period: "2025.07 - 2026.07",
    scope: ["AI agent 团队", "PM", "研发", "新媒体运营", "海外团队"],
    roleTypes: ["AI", "海外"],
    keyRoles: ["AI agent 应用工程师", "AI 产品经理", "FDE", "前后端工程师", "海外销售"],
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
    roleTypes: ["工程师"],
    keyRoles: ["算法工程师", "数据标注", "数据标定", "硬件工程师"],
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

export const aiProjects: AIProject[] = [
  {
    name: "DeerRecall",
    description: "AI 招聘工作台，聚焦人才召回、简历搜选、AI 识别与分析，辅助 HR 决策。",
    tags: ["人才召回", "简历分析", "候选人画像"],
    screenshot: {
      src: "/project-screenshots/deerrecall.png",
      alt: "DeerRecall 项目截图预览",
    },
  },
  {
    name: "HR agent",
    description: "内部 HR agent，覆盖 Offer 流程、审批字段、邮件模板、AI 助手和入职动作。",
    tags: ["Offer 自动化", "审批字段", "入职流程"],
    screenshot: {
      src: "/project-screenshots/ai-hr-agent.png",
      alt: "AI HR agent 项目截图预览",
    },
  },
];

export const workflowSteps = [
  "Search",
  "Extract",
  "Analyze",
  "Interview",
  "Offer",
  "Onboard",
  "Decision support",
];

export const timeline = [
  { label: "ForentX / 一起住好房", value: "海外 & 技术招聘负责人", meta: "2025.07 - 2026.07" },
  { label: "北京鉴智机器人", value: "HRBP", meta: "2024.12 - 2025.07" },
  { label: "快手 - 可灵 AI", value: "产品实习生 PTA", meta: "2024.06 - 2024.09" },
  { label: "昆士兰大学", value: "BEL 学院 · 专业会计", meta: "2020.02 - 2021.11" },
  { label: "北京大学", value: "光华管理学院 · 市场营销", meta: "2013.09 - 2019.06" },
];

export const publicPageText = [
  "马一鸣 · Tim",
  "AI-native Recruiting Lead",
  "AI 型招聘负责人｜技术招聘、海外团队、招聘自动化强交付",
  "把 AI 嵌入招聘漏斗、候选人评估、Offer 流程与入职自动化等 · Vibe Coding重度使用者 · AI / 研发 / 海外岗位中完成高质量的可量化交付",
  ...metrics.hero.map((item) => `${item.value} ${item.label}`),
  ...caseStudies.flatMap((item) => [
    item.title,
    item.period,
    ...item.scope,
    ...item.roleTypes,
    ...item.keyRoles,
    ...item.channels,
    ...item.highlights,
    ...item.aiInvolvement,
  ]),
  ...aiProjects.flatMap((item) => [item.name, item.description, ...item.tags]),
  ...aiToolchain,
  ...workflowSteps,
  ...timeline.flatMap((item) => [item.label, item.value, item.meta]),
].join(" ");
