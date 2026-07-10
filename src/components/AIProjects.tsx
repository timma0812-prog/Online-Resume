import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Bot, Maximize2, Workflow, X } from "lucide-react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { aiProjects } from "../data/resume";
import type { AIProject } from "../data/resume";

const icons = [Bot, Workflow];
const motionIds = ["deerrecall", "ai-hr-agent"];

function reducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

export function AIProjects() {
  const [activeProject, setActiveProject] = useState<AIProject | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const activeMotionId = activeProject ? motionIds[aiProjects.indexOf(activeProject)] ?? activeProject.name : "";

  useGSAP(
    () => {
      if (!activeProject || reducedMotion()) {
        return;
      }

      const panel = lightboxRef.current?.querySelector(".project-lightbox-panel");
      const image = lightboxRef.current?.querySelector(".project-lightbox-image");
      if (!panel || !image) {
        return;
      }

      gsap.fromTo(panel, { opacity: 0, y: 28, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "power3.out" });
      gsap.fromTo(image, { opacity: 0.72, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.52, ease: "power3.out" });
    },
    { dependencies: [activeProject], scope: lightboxRef },
  );

  const lightbox = activeProject ? (
    <div
      className="project-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${activeProject.name} 项目截图`}
      data-transition-target={activeMotionId}
      ref={lightboxRef}
    >
      <div className="project-lightbox-panel">
        <div className="project-lightbox-header">
          <div>
            <p className="eyebrow light">Project Screenshot</p>
            <h3>{activeProject.name}</h3>
          </div>
          <button type="button" aria-label="关闭项目截图预览" onClick={() => setActiveProject(null)}>
            <X size={20} />
          </button>
        </div>
        <div className="project-lightbox-viewport">
          <img
            src={activeProject.screenshot.src}
            alt={`${activeProject.name} 项目截图大图`}
            className="project-lightbox-image"
          />
        </div>
      </div>
    </div>
  ) : null;

  return (
    <section className="section projects" id="projects">
      <div className="section-heading">
        <p className="eyebrow light">AI Projects</p>
        <h2>把招聘需求做成可运行的 HR 工作流</h2>
        <p>项目名只保留公开安全版本，用来证明 AI Toolchain 能服务招聘交付主线。</p>
      </div>
      <div className="project-grid">
        {aiProjects.map((project, index) => {
          const Icon = icons[index] ?? Bot;
          return (
            <article className="project-card" key={project.name}>
              <button
                className="project-shot"
                type="button"
                aria-label={`放大查看 ${project.name} 项目截图`}
                data-transition-source={motionIds[index] ?? project.name}
                data-motion-depth="project-preview"
                onClick={() => setActiveProject(project)}
              >
                <img src={project.screenshot.src} alt={project.screenshot.alt} loading="lazy" />
                <span>
                  <Maximize2 size={16} />
                  放大查看
                </span>
              </button>
              <div className="project-content">
                <Icon size={24} />
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {lightbox && typeof document !== "undefined" ? createPortal(lightbox, document.body) : lightbox}
    </section>
  );
}
