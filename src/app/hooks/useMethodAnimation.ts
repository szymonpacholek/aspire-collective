import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface MethodAnimationRefs {
  methodSectionRef: RefObject<HTMLDivElement | null>;
  cloudRef: RefObject<SVGSVGElement | null>;
}

export function useMethodAnimation({ methodSectionRef, cloudRef }: MethodAnimationRefs) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!methodSectionRef.current) return;

    const ctx = gsap.context(() => {
      if (cloudRef.current) {
        gsap.to(cloudRef.current, {
          y: 120,
          x: -60,
          scale: 1.05,
          rotation: 3,
          ease: "none",
          scrollTrigger: {
            trigger: methodSectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }

      gsap.fromTo(
        ".method-heading-reveal",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: methodSectionRef.current, start: "top 70%" },
        },
      );

      gsap.fromTo(
        ".mist-word",
        { opacity: 0, filter: "blur(12px)", y: 15 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          stagger: 0.015,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: "#method-copy", start: "top 80%" },
        },
      );
    });

    return () => ctx.revert();
  }, []);
}
