import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface MilestonesAnimationRefs {
  timelineContainerRef: RefObject<HTMLDivElement | null>;
  timelineLineRef: RefObject<HTMLDivElement | null>;
  milestoneCardsRef: RefObject<(HTMLDivElement | null)[]>;
  milestoneDotsRef: RefObject<(HTMLDivElement | null)[]>;
}

export function useMilestonesAnimation({
  timelineContainerRef,
  timelineLineRef,
  milestoneCardsRef,
  milestoneDotsRef,
}: MilestonesAnimationRefs) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!timelineContainerRef.current || !timelineLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(timelineLineRef.current, { height: 0 });

      ScrollTrigger.create({
        trigger: timelineContainerRef.current,
        start: "top 50%",
        end: "bottom 50%",
        scrub: true,
        onUpdate: (self) => {
          if (!timelineContainerRef.current || !timelineLineRef.current) return;

          const containerHeight =
            timelineContainerRef.current.getBoundingClientRect().height;
          const idealHeight = self.progress * containerHeight;
          let targetHeight = idealHeight;

          const pauseWindow = window.innerHeight * 0.3;
          const catchupWindow = window.innerHeight * 0.2;

          milestoneDotsRef.current.forEach((dot) => {
            if (!dot) return;
            let y = 0;
            let curr: HTMLElement | null = dot;
            while (curr && curr !== timelineContainerRef.current) {
              y += curr.offsetTop;
              curr = curr.offsetParent as HTMLElement;
            }
            const dotY = y + dot.offsetHeight / 2;

            if (idealHeight >= dotY && idealHeight <= dotY + pauseWindow) {
              targetHeight = dotY;
            } else if (
              idealHeight > dotY + pauseWindow &&
              idealHeight <= dotY + pauseWindow + catchupWindow
            ) {
              const progress =
                (idealHeight - (dotY + pauseWindow)) / catchupWindow;
              targetHeight = dotY + (idealHeight - dotY) * progress;
            }
          });

          gsap.to(timelineLineRef.current, {
            height: targetHeight,
            duration: 0.15,
            ease: "power1.out",
          });
        },
      });

      milestoneCardsRef.current.forEach((card, index) => {
        if (!card) return;
        const dot = milestoneDotsRef.current[index];
        const isLeft = index % 2 === 0;

        gsap.fromTo(
          card,
          { opacity: 0, x: isLeft ? -100 : 100 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: dot,
              start: "center 50%",
              toggleActions: "play none none reverse",
            },
          },
        );

        if (dot) {
          gsap.fromTo(
            dot,
            {
              scale: 0.5,
              backgroundColor: "transparent",
              borderColor: "#e4e4e7",
            },
            {
              scale: 1,
              backgroundColor: "#FFD700",
              borderColor: "#FFD700",
              boxShadow: "0 0 20px rgba(255, 215, 0, 0.6)",
              duration: 0.2,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: dot,
                start: "top 50%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);
}
