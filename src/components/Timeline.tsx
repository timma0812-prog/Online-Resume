import { GraduationCap, Route } from "lucide-react";
import { timeline } from "../data/resume";

export function Timeline() {
  return (
    <section className="section timeline-section">
      <div className="section-heading">
        <p className="eyebrow light">Timeline</p>
        <h2>AI、技术招聘和海外背景的组合履历</h2>
      </div>
      <div className="timeline">
        {timeline.map((item) => {
          const Icon = item.label.includes("大学") ? GraduationCap : Route;
          return (
            <article className="timeline-item" key={`${item.label}-${item.meta}`}>
              <Icon size={18} />
              <div>
                <h3>{item.label}</h3>
                <p>{item.value}</p>
              </div>
              <span>{item.meta}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
