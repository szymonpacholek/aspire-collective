"use client";

import { RefObject } from "react";
import { useMilestonesAnimation } from "@/app/hooks/useMilestonesAnimation";
import { Milestone } from "@/app/lib/data";
import Galaxy from "@/components/Galaxy";

interface MilestonesSectionProps {
  isDark: boolean;
  milestones: Milestone[];
  timelineSectionRef: RefObject<HTMLDivElement | null>;
  timelineContainerRef: RefObject<HTMLDivElement | null>;
  timelineLineRef: RefObject<HTMLDivElement | null>;
  milestoneCardsRef: RefObject<(HTMLDivElement | null)[]>;
  milestoneDotsRef: RefObject<(HTMLDivElement | null)[]>;
}

export default function MilestonesSection({
  isDark,
  milestones,
  timelineSectionRef,
  timelineContainerRef,
  timelineLineRef,
  milestoneCardsRef,
  milestoneDotsRef,
}: MilestonesSectionProps) {
  useMilestonesAnimation({
    timelineContainerRef,
    timelineLineRef,
    milestoneCardsRef,
    milestoneDotsRef,
  });

  return (
    <section
      ref={timelineSectionRef}
      className="py-40 relative overflow-hidden w-full"
    >
      {isDark && (
        <div className="absolute inset-0 z-0 pointer-events-none w-full h-full">
          <Galaxy
            mouseRepulsion
            mouseInteraction={false}
            density={0.3}
            glowIntensity={0.1}
            saturation={0.2}
            hueShift={30}
            twinkleIntensity={0}
            rotationSpeed={0.05}
            repulsionStrength={3}
            autoCenterRepulsion={0}
            starSpeed={0.9}
            speed={0.4}
          />
        </div>
      )}
      <div className="max-w-6xl mx-auto px-8 w-full relative z-10">
        <div className="text-center mb-32 relative z-10">
          <h3
            className={`text-xl font-bold tracking-[0.01rem] uppercase mb-4 transition-colors duration-700 ${isDark ? "text-[#FFD700]" : "text-zinc-500"}`}
          >
            The Progression
          </h3>
          <h2
            className={`text-5xl md:text-7xl font-black font-[family-name:var(--font-kanit)] uppercase tracking-[0.01rem] transition-colors duration-700 ${isDark ? "text-white" : "text-zinc-900"}`}
          >
            The Milestones.
          </h2>
        </div>

        <div
          className="relative w-full max-w-5xl mx-auto"
          ref={timelineContainerRef}
        >
          <div
            className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 border-l-2 border-dashed transition-colors duration-700 ${isDark ? "border-zinc-800" : "border-zinc-300"}`}
          />
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 pointer-events-none z-10">
            <div
              ref={timelineLineRef}
              className="w-full h-0 bg-[#FFD700] shadow-[0_0_15px_rgba(255,215,0,0.5)]"
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 !== 0;
              return (
                <div
                  key={index}
                  className={`relative flex items-center md:justify-between flex-col md:flex-row ${isLeft ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="absolute left-4 md:left-1/2 top-10 md:top-1/2 -translate-y-1/2 -translate-x-[calc(50%-1px)] md:-translate-x-1/2 z-20">
                    <div
                      ref={(el) => {
                        milestoneDotsRef.current[index] = el;
                      }}
                      className={`w-5 h-5 md:w-6 md:h-6 rounded-full border-4 transition-colors duration-700 ${isDark ? "bg-black border-zinc-800" : "bg-white border-zinc-300"}`}
                    />
                  </div>
                  <div
                    ref={(el) => {
                      milestoneCardsRef.current[index] = el;
                    }}
                    className={`w-full md:w-[45%] pl-12 md:pl-0 ${isLeft ? "md:pr-16 md:text-right" : "md:pl-16 text-left"}`}
                  >
                    <div
                      className={`p-8 md:p-10 rounded-[2.5rem] border transition-colors duration-700 hover:shadow-2xl hover:-translate-y-2 group ${isDark ? "bg-[#111111] border-zinc-800 hover:border-zinc-700" : "bg-white border-zinc-200 hover:border-zinc-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)]"}`}
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-colors duration-700 ${isLeft ? "md:ml-auto" : ""} ${isDark ? "bg-zinc-900 text-[#FFD700]" : "bg-zinc-100 text-[#FFD700]"}`}
                      >
                        {milestone.icon}
                      </div>
                      <h4 className="text-[#FFD700] font-bold text-sm tracking-widest uppercase mb-3">
                        {milestone.subtitle}
                      </h4>
                      <h3
                        className={`text-3xl md:text-4xl font-black font-[family-name:var(--font-kanit)] mb-4 leading-tight transition-colors duration-700 ${isDark ? "text-white" : "text-zinc-900"}`}
                      >
                        {milestone.title}
                      </h3>
                      <p
                        className={`text-lg font-light leading-relaxed transition-colors duration-700 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}
                      >
                        {milestone.text}
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
