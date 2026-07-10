import { AIProjects } from "./components/AIProjects";
import { AnimatedSection } from "./components/AnimatedSection";
import { CaseStudy } from "./components/CaseStudy";
import { ContactPanel } from "./components/ContactPanel";
import { Dashboard } from "./components/Dashboard";
import { Hero } from "./components/Hero";
import { RecruitingMotionStory } from "./components/RecruitingMotionStory";
import { SectionNav } from "./components/SectionNav";
import { Timeline } from "./components/Timeline";
import { Toolchain } from "./components/Toolchain";

export function App() {
  return (
    <>
      <SectionNav />
      <main>
        <Hero />
        <AnimatedSection>
          <Dashboard />
        </AnimatedSection>
        <RecruitingMotionStory />
        <AnimatedSection>
          <CaseStudy />
        </AnimatedSection>
        <AnimatedSection>
          <AIProjects />
        </AnimatedSection>
        <AnimatedSection>
          <Toolchain />
        </AnimatedSection>
        <AnimatedSection>
          <Timeline />
        </AnimatedSection>
        <AnimatedSection>
          <ContactPanel />
        </AnimatedSection>
      </main>
    </>
  );
}
