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
            <button type="button" aria-label="复制邮箱" onClick={() => copyValue("email", contact.email)}>
              <Mail size={18} />
              <span>{contact.email}</span>
              {copied === "email" ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <button type="button" aria-label="复制手机号" onClick={() => copyValue("phone", contact.phone)}>
              <Phone size={18} />
              <span>{contact.phone}</span>
              {copied === "phone" ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <button type="button" aria-label="复制微信" onClick={() => copyValue("wechat", contact.wechat)}>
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
