"use client";

import { useRef, useState } from "react";

export function usePageState() {
  const [isDark, setIsDark] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const visualTextGroupRef = useRef<SVGGElement>(null);
  const eyebrowRef = useRef<SVGTextElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<SVGSVGElement>(null);
  const visualZoomTargetRef = useRef<SVGTSpanElement>(null);
  const maskCircleRef = useRef<SVGCircleElement>(null);
  const portalContentRef = useRef<HTMLDivElement>(null);
  const noiseOverlayRef = useRef<HTMLDivElement>(null);

  const methodSectionRef = useRef<HTMLDivElement>(null);
  const phasesContainerRef = useRef<HTMLDivElement>(null);
  const phase1Ref = useRef<HTMLDivElement>(null);
  const phase2Ref = useRef<HTMLDivElement>(null);
  const phase3Ref = useRef<HTMLDivElement>(null);

  const timelineSectionRef = useRef<HTMLDivElement>(null);
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const milestoneCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const milestoneDotsRef = useRef<(HTMLDivElement | null)[]>([]);

  return {
    isDark,
    toggleTheme: () => setIsDark((v) => !v),
    containerRef,
    visualTextGroupRef,
    eyebrowRef,
    videoRef,
    chevronRef,
    cloudRef,
    visualZoomTargetRef,
    maskCircleRef,
    portalContentRef,
    noiseOverlayRef,
    methodSectionRef,
    phasesContainerRef,
    phase1Ref,
    phase2Ref,
    phase3Ref,
    timelineSectionRef,
    timelineContainerRef,
    timelineLineRef,
    milestoneCardsRef,
    milestoneDotsRef,
  };
}
