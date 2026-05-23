import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface HeroAnimationRefs {
  containerRef: RefObject<HTMLDivElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  visualTextGroupRef: RefObject<SVGGElement | null>;
  visualZoomTargetRef: RefObject<SVGTSpanElement | null>;
  maskCircleRef: RefObject<SVGCircleElement | null>;
  eyebrowRef: RefObject<SVGTextElement | null>;
  portalContentRef: RefObject<HTMLDivElement | null>;
  noiseOverlayRef: RefObject<HTMLDivElement | null>;
}

export function useHeroAnimation(refs: HeroAnimationRefs) {
  const {
    containerRef,
    videoRef,
    visualTextGroupRef,
    visualZoomTargetRef,
    maskCircleRef,
    eyebrowRef,
    portalContentRef,
    noiseOverlayRef,
  } = refs;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let isUnmounted = false;
    let mm = gsap.matchMedia();

    const init = () => {
      if (isUnmounted) return;
      if (
        !containerRef.current ||
        !visualTextGroupRef.current ||
        !maskCircleRef.current ||
        !videoRef.current ||
        !eyebrowRef.current
      )
        return;

      let originX = 1060; // Safe default for Kanit 240
      let originY = 540;

      if (visualZoomTargetRef.current) {
        try {
          const textEl = visualZoomTargetRef.current
            .parentNode as SVGTextElement;
          let bbox;
          if (textEl && typeof textEl.getExtentOfChar === "function") {
            const textContent = textEl.textContent || "";
            const oIndex = textContent.indexOf("O");
            if (oIndex !== -1) {
              bbox = textEl.getExtentOfChar(oIndex);
            }
          }
          if (!bbox) {
            bbox = visualZoomTargetRef.current.getBBox();
          }
          if (bbox && bbox.width > 0) {
            originX = bbox.x + bbox.width / 2;
            originY = bbox.y + bbox.height / 2;
          }
        } catch {
          /* fallback */
        }
      }

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          let { isMobile } = context.conditions as { isMobile: boolean };

          // Responsive starting scale: shrinks text natively via SVG transform on mobile so it fits screen width
          const targetScale = isMobile ? 0.35 : 1;
          const eyebrowScale = isMobile ? 0.55 : 1;
          const centerX = 960;

          // Math to keep the visual center of the text exactly at 960 while scaling around the 'O' (originX)
          const targetDx = (centerX - originX) * (1 - targetScale);
          const initialScale = 0.15;
          const initialDx = (centerX - originX) * (1 - initialScale);

          gsap.set(visualTextGroupRef.current, {
            svgOrigin: `${originX} ${originY}`,
            scale: initialScale,
            x: initialDx,
            y: -1500,
            opacity: 0,
            fill: "#FFD700",
            stroke: "#FFD700",
            strokeWidth: 2,
          });

          if (maskCircleRef.current) {
            maskCircleRef.current.setAttribute("cx", originX.toString());
            maskCircleRef.current.setAttribute("cy", originY.toString());
            gsap.set(maskCircleRef.current, { x: targetDx }); // Shift mask to perfectly align with shifted 'O'
          }

          gsap.set(eyebrowRef.current, {
            svgOrigin: "960 430",
            scale: eyebrowScale,
            y: -1000,
            opacity: 0,
          });

          const videoDuration =
            videoRef.current?.duration && !isNaN(videoRef.current.duration)
              ? videoRef.current.duration
              : 5;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
            },
          });

          tl.to(
            videoRef.current,
            { currentTime: videoDuration, duration: 5.0, ease: "none" },
            0,
          );
          tl.to(
            videoRef.current,
            { scale: 1.25, duration: 5.0, ease: "none" },
            0,
          );
          tl.fromTo(
            visualTextGroupRef.current,
            { y: -1500, scale: initialScale, x: initialDx, opacity: 0 },
            {
              y: 0,
              scale: targetScale,
              x: targetDx,
              opacity: 1,
              duration: 1.5,
              ease: "power2.out",
            },
            2.5,
          );
          const eyebrowTargetY = isMobile ? 0 : -50;

          tl.to(
            eyebrowRef.current,
            {
              y: eyebrowTargetY,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
            },
            5.25,
          );
          tl.to(
            eyebrowRef.current,
            {
              opacity: 0,
              y: eyebrowTargetY - 40,
              duration: 0.75,
              ease: "power2.in",
            },
            6.75,
          );

          if (portalContentRef.current) {
            gsap.set(portalContentRef.current, { opacity: 0, y: 30 });
            tl.to(
              portalContentRef.current,
              { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" },
              6.75,
            );
          }

          if (noiseOverlayRef.current) {
            tl.to(
              noiseOverlayRef.current,
              { opacity: 0, duration: 1.0, ease: "power2.inOut" },
              6.75,
            );
          }

          tl.to(
            visualTextGroupRef.current,
            { scale: 50, duration: 3.0, ease: "power3.in" },
            6.75,
          );
          tl.to(
            maskCircleRef.current,
            { attr: { r: 2500 }, duration: 3.0, ease: "power3.in" },
            6.75,
          );
          tl.to(videoRef.current, { opacity: 1, duration: 0.1 }, 0);
          tl.to(
            videoRef.current,
            { opacity: 0, duration: 1.5, ease: "power2.inOut" },
            8.25,
          );
          tl.to(
            visualTextGroupRef.current,
            { opacity: 0, duration: 0.5, ease: "power2.out" },
            9.25,
          );
        },
      );
    };

    const run = () => setTimeout(init, 50);

    if (document.fonts) {
      Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 300)),
      ]).then(run);
    } else {
      run();
    }

    return () => {
      isUnmounted = true;
      mm.revert();
    };
  }, []);
}
