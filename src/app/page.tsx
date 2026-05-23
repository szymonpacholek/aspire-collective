"use client";

import { usePageState } from "@/app/hooks/usePageState";
import { milestones, testimonialsList, methodText1, methodText2 } from "@/app/lib/data";

import ThemeToggle from "@/app/components/ThemeToggle";
import HeroSection from "@/app/components/HeroSection";
import MethodSection from "@/app/components/MethodSection";
import ThreePhasesSection from "@/app/components/ThreePhasesSection";
import MilestonesSection from "@/app/components/MilestonesSection";
import TestimonialsSection from "@/app/components/TestimonialsSection";
import PricingSection from "@/app/components/PricingSection";
import CtaSection from "@/app/components/CtaSection";
import Footer from "@/app/components/Footer";

export default function Home() {
  const state = usePageState();

  return (
    <main className="relative w-full bg-black text-white font-[family-name:var(--font-inter)] selection:bg-[#FFD700] selection:text-black transition-colors duration-300">
      <style dangerouslySetInnerHTML={{ __html: `@keyframes marquee{0%{transform:translateX(0%)}100%{transform:translateX(-50%)}}.animate-marquee{animation:marquee 40s linear infinite}` }} />

      <ThemeToggle isDark={state.isDark} onToggle={state.toggleTheme} />

      <HeroSection
        isDark={state.isDark}
        containerRef={state.containerRef}
        portalContentRef={state.portalContentRef}
        videoRef={state.videoRef}
        maskCircleRef={state.maskCircleRef}
        visualTextGroupRef={state.visualTextGroupRef}
        visualZoomTargetRef={state.visualZoomTargetRef}
        eyebrowRef={state.eyebrowRef}
        chevronRef={state.chevronRef}
        noiseOverlayRef={state.noiseOverlayRef}
      />

      <div className={`relative z-20 pb-0 transition-colors duration-300 ${state.isDark ? "bg-black text-white" : "bg-[#F9F9F9] text-zinc-900"}`}>
        <MethodSection
          isDark={state.isDark}
          text1={methodText1}
          text2={methodText2}
          methodSectionRef={state.methodSectionRef}
          cloudRef={state.cloudRef}
        />

        <ThreePhasesSection
          isDark={state.isDark}
          phasesContainerRef={state.phasesContainerRef}
          phase1Ref={state.phase1Ref}
          phase2Ref={state.phase2Ref}
          phase3Ref={state.phase3Ref}
        />

        <MilestonesSection
          isDark={state.isDark}
          milestones={milestones}
          timelineSectionRef={state.timelineSectionRef}
          timelineContainerRef={state.timelineContainerRef}
          timelineLineRef={state.timelineLineRef}
          milestoneCardsRef={state.milestoneCardsRef}
          milestoneDotsRef={state.milestoneDotsRef}
        />

        <TestimonialsSection isDark={state.isDark} testimonialsList={testimonialsList} />

        <PricingSection isDark={state.isDark} />

        <CtaSection isDark={state.isDark} />

        <Footer isDark={state.isDark} />
      </div>
    </main>
  );
}
