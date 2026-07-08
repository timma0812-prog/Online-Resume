import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactPanel } from "./ContactPanel";
import { contact } from "../data/resume";

describe("ContactPanel", () => {
  beforeEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
  });

  it("hides private contact details until the user asks to reveal them", () => {
    render(<ContactPanel />);

    expect(document.body.textContent).not.toContain(contact.email);
    expect(document.body.textContent).not.toContain(contact.phone);
    expect(document.body.textContent).not.toContain(contact.wechat);

    fireEvent.click(screen.getByRole("button", { name: /显示联系方式/ }));

    expect(screen.getByText(contact.email)).toBeInTheDocument();
    expect(screen.getByText(contact.phone)).toBeInTheDocument();
    expect(screen.getByText(contact.wechat)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /隐藏联系方式/ }));

    expect(document.body.textContent).not.toContain(contact.email);
    expect(document.body.textContent).not.toContain(contact.phone);
    expect(document.body.textContent).not.toContain(contact.wechat);
  });

  it("copies revealed contact values", async () => {
    render(<ContactPanel />);

    fireEvent.click(screen.getByRole("button", { name: /显示联系方式/ }));
    fireEvent.click(screen.getByRole("button", { name: /复制邮箱/ }));

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(contact.email);
    });
  });
});
