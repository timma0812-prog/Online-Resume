import { describe, expect, it } from "vitest";
import {
  aiProjects,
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

  it("keeps the approved AI Toolchain only", () => {
    expect(aiToolchain).toEqual(["Codex", "Claude Code", "ChatGPT", "Gemini", "OpenClaw"]);
    for (const term of forbiddenPublicTerms) {
      expect(aiToolchain).not.toContain(term);
    }
  });

  it("uses the approved ForentX project names", () => {
    expect(aiProjects.map((project) => project.name)).toEqual(["DeerRecall", "HR agent"]);
  });

  it("keeps forbidden public terms out of visible page copy", () => {
    for (const term of forbiddenPublicTerms) {
      expect(publicPageText).not.toContain(term);
    }
  });

  it("uses the approved hero identity and statement copy", () => {
    expect(publicPageText).toContain("马一鸣 · Tim");
    expect(publicPageText).toContain("AI-native Recruiting Lead");
    expect(publicPageText).toContain(
      "把 AI 嵌入招聘漏斗、候选人评估、Offer 流程与入职自动化等 · Vibe Coding重度使用者 · AI / 研发 / 海外岗位中完成高质量的可量化交付",
    );
    expect(publicPageText).not.toContain("马一鸣 · AI-native Recruiting Lead");
    expect(publicPageText).not.toContain("在 AI / 研发 / 海外岗位中完成可量化交付。");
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
