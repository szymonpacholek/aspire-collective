import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface PhasesAnimationRefs {
  phase1Ref: RefObject<HTMLDivElement | null>;
  phase2Ref: RefObject<HTMLDivElement | null>;
  phase3Ref: RefObject<HTMLDivElement | null>;
}

export function usePhasesAnimation({ phase1Ref, phase2Ref, phase3Ref }: PhasesAnimationRefs) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      [phase1Ref.current, phase2Ref.current, phase3Ref.current].forEach((phase) => {
        if (!phase) return;
        gsap.fromTo(
          phase,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: phase, start: "top bottom", end: "top 80%", scrub: true },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);
}
