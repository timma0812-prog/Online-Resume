import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AIProjects } from "./AIProjects";

describe("AIProjects", () => {
  it("renders project screenshots and opens a large preview for HR review", () => {
    render(<AIProjects />);

    expect(screen.getByRole("img", { name: "DeerRecall 项目截图预览" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "AI HR agent 项目截图预览" })).toBeInTheDocument();

    const deerRecallButton = screen.getByRole("button", { name: "放大查看 DeerRecall 项目截图" });
    expect(deerRecallButton).toHaveAttribute("data-transition-source", "deerrecall");
    expect(deerRecallButton).toHaveAttribute("data-motion-depth", "project-preview");

    fireEvent.click(deerRecallButton);

    const dialog = screen.getByRole("dialog", { name: "DeerRecall 项目截图" });
    expect(dialog).toBeInTheDocument();
    expect(dialog.parentElement).toBe(document.body);
    expect(dialog).toHaveAttribute("data-transition-target", "deerrecall");
    expect(screen.getByRole("img", { name: "DeerRecall 项目截图大图" })).toHaveAttribute(
      "src",
      "/project-screenshots/deerrecall.png",
    );

    fireEvent.click(screen.getByRole("button", { name: "关闭项目截图预览" }));

    expect(screen.queryByRole("dialog", { name: "DeerRecall 项目截图" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "放大查看 HR agent 项目截图" }));

    expect(screen.getByRole("dialog", { name: "HR agent 项目截图" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "HR agent 项目截图大图" })).toHaveAttribute(
      "src",
      "/project-screenshots/ai-hr-agent.png",
    );
  });
});
