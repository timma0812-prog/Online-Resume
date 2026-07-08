import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type AnimatedSectionProps = {
  children: ReactNode;
};

function prefersReducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

export function AnimatedSection({ children }: AnimatedSectionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = scope.current;
      if (!element || prefersReducedMotion()) {
        gsap.set(element, { opacity: 1, y: 0 });
        return;
      }

      if (element.getBoundingClientRect().top < window.innerHeight) {
        gsap.from(element, {
          opacity: 0,
          y: 24,
          duration: 0.68,
          ease: "power3.out",
          delay: 0.18,
        });
        return;
      }

      gsap.fromTo(
        element,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            once: true,
            toggleActions: "play none none none",
          },
        },
      );
    },
    { scope },
  );

  return (
    <div className="animated-section" ref={scope}>
      {children}
    </div>
  );
}
