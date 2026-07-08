import { Bot, Workflow } from "lucide-react";
import { aiProjects } from "../data/resume";

const icons = [Bot, Workflow];

export function AIProjects() {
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
