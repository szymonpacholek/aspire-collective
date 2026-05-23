import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CtaAnimationRefs {
  sectionRef: RefObject<HTMLElement | null>;
  line1Ref: RefObject<HTMLHeadingElement | null>;
  line2Ref: RefObject<HTMLHeadingElement | null>;
  eyebrowRef: RefObject<HTMLParagraphElement | null>;
  statsRef: RefObject<HTMLDivElement | null>;
  stat1Ref: RefObject<HTMLSpanElement | null>;
  stat2Ref: RefObject<HTMLSpanElement | null>;
  stat3Ref: RefObject<HTMLSpanElement | null>;
  ctaButtonRef: RefObject<HTMLButtonElement | null>;
  dividerRef: RefObject<HTMLDivElement | null>;
}

export function useCtaAnimation(refs: CtaAnimationRefs) {
  const { sectionRef, line1Ref, line2Ref, eyebrowRef, statsRef, stat1Ref, stat2Ref, stat3Ref, ctaButtonRef, dividerRef } = refs;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      gsap.set([line1Ref.current, line2Ref.current], { yPercent: 110 });
      gsap.set(eyebrowRef.current, { yPercent: 120, opacity: 0 });
      gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(ctaButtonRef.current, { scale: 0.6, opacity: 0 });
      gsap.set(statsRef.current, { opacity: 0, y: 30 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      tl.to(eyebrowRef.current, { yPercent: 0, opacity: 1, duration: 0.7 })
        .to(line1Ref.current, { yPercent: 0, duration: 1.0 }, "-=0.4")
        .to(line2Ref.current, { yPercent: 0, duration: 1.0 }, "-=0.7")
        .to(dividerRef.current, { scaleX: 1, duration: 1.2, ease: "power2.inOut" }, "-=0.4")
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.8")
        .to(ctaButtonRef.current, { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.5)" }, "-=0.5");

      const statTargets = [
        { ref: stat1Ref, target: 200 },
        { ref: stat2Ref, target: 98 },
        { ref: stat3Ref, target: 3 },
      ];

      statTargets.forEach(({ ref, target }) => {
        if (!ref.current) return;
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: "top 80%",
          onEnter: () => {
            gsap.to({ val: 0 }, {
              val: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: function () {
                if (ref.current) ref.current.textContent = Math.round(this.targets()[0].val).toString();
              },
            });
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);
}
