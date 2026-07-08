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
