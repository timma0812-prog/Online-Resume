import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { contact } from "./data/resume";

const forbiddenPublicTerms = ["DeerCall", "DeepSeek", "Manus"];

describe("App", () => {
  it("renders the approved AI HR resume content without revealing private contact details", () => {
    render(<App />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("马一鸣 · Tim");
    expect(heading.querySelector(".hero-name")).toHaveTextContent("马一鸣 · Tim");
    expect(heading.querySelector(".hero-role")).toHaveTextContent("AI-native Recruiting Lead");
    expect(screen.getByText("AI 型招聘负责人｜技术招聘、海外团队、招聘自动化强交付")).toBeInTheDocument();
    expect(
      screen.getByText(
        "把 AI 嵌入招聘漏斗、候选人评估、Offer 流程与入职自动化等 · Vibe Coding重度使用者 · AI / 研发 / 海外岗位中完成高质量的可量化交付",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Recruiting Delivery Dashboard")).toBeInTheDocument();
    expect(screen.getAllByText("ForentX / 一起住好房").length).toBeGreaterThan(0);
    expect(screen.getAllByText("北京鉴智机器人").length).toBeGreaterThan(0);
    expect(screen.getByText("DeerRecall")).toBeInTheDocument();
    expect(screen.getByText("HR agent")).toBeInTheDocument();

    for (const value of ["381", "280", "261", "60", "57", "579", "357", "150", "31", "20"]) {
      expect(screen.getAllByText(value).length).toBeGreaterThan(0);
    }

    const visibleText = document.body.textContent ?? "";
    expect(visibleText).not.toContain(contact.email);
    expect(visibleText).not.toContain(contact.phone);
    expect(visibleText).not.toContain(contact.wechat);
    for (const term of forbiddenPublicTerms) {
      expect(visibleText).not.toContain(term);
    }
  });
});
