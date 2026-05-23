"use client";

import { RefObject } from "react";
import { usePhasesAnimation } from "@/app/hooks/usePhasesAnimation";

interface ThreePhasesProps {
  isDark: boolean;
  phasesContainerRef: RefObject<HTMLDivElement | null>;
  phase1Ref: RefObject<HTMLDivElement | null>;
  phase2Ref: RefObject<HTMLDivElement | null>;
  phase3Ref: RefObject<HTMLDivElement | null>;
}

import TiltCard from "./TiltCard";
import SplitTextReveal from "./SplitTextReveal";

export default function ThreePhasesSection({
  isDark,
  phasesContainerRef,
  phase1Ref,
  phase2Ref,
  phase3Ref,
}: ThreePhasesProps) {
  usePhasesAnimation({ phase1Ref, phase2Ref, phase3Ref });

  return (
    <section
      className="py-40 px-8 max-w-6xl mx-auto relative"
      ref={phasesContainerRef}
    >
      <div className="mb-32 md:mb-48 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <h3
            className={`text-xl font-bold tracking-[0.01rem] uppercase mb-4 transition-colors duration-700 ${isDark ? "text-[#FFD700]" : "text-zinc-500"}`}
          >
            The Architecture
          </h3>
          <SplitTextReveal
            text="The Three Phases."
            className={`text-6xl md:text-8xl font-black font-[family-name:var(--font-kanit)] uppercase tracking-[0.01rem] transition-colors duration-700 ${isDark ? "text-white" : "text-zinc-900"}`}
          />
        </div>
        <p
          className={`max-w-sm text-xl font-light pb-4 transition-colors duration-700 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}
        >
          A systematic approach to solidifying abstract ambitions into reality.
        </p>
      </div>

      <div className="relative pb-32">
        <div
          ref={phase1Ref}
          className={`sticky top-[15vh] md:top-[20vh] transition-colors duration-700 transform origin-top`}
          style={{ zIndex: 1 }}
        >
          <TiltCard className={`relative overflow-hidden rounded-[3rem] p-10 md:p-20 border shadow-2xl ${isDark ? "bg-[#111111] border-zinc-800" : "bg-white border-zinc-200"}`}>
            <div
              className={`absolute -right-10 -top-20 text-[15rem] md:text-[25rem] font-black font-[family-name:var(--font-kanit)] italic leading-none transition-colors duration-700 pointer-events-none select-none ${isDark ? "text-white/[0.03]" : "text-black/[0.03]"}`}
            >
              01
            </div>
            <div className="relative z-10 max-w-3xl pointer-events-none">
              <p className="text-[#FFD700] uppercase tracking-widest font-bold mb-6 text-sm md:text-base">
                Phase 01 &mdash; The Vision
              </p>
              <h3
                className={`text-5xl md:text-7xl font-black font-[family-name:var(--font-kanit)] mb-8 uppercase tracking-[0.01rem] transition-colors duration-700 ${isDark ? "text-white" : "text-zinc-900"}`}
              >
                Elevation
              </h3>
              <p
                className={`text-2xl md:text-3xl font-light leading-relaxed transition-colors duration-700 ${isDark ? "text-zinc-300" : "text-zinc-600"}`}
              >
                We identify the &ldquo;High Hopes.&rdquo; We clear the mental fog
                to see the path that others miss. This is about defining your
                &ldquo;Sky-High&rdquo; objective without the weight of fear.
              </p>
            </div>
          </TiltCard>
        </div>

        <div
          ref={phase2Ref}
          className={`sticky top-[15vh] md:top-[20vh] transition-colors duration-700 transform origin-top mt-[40vh]`}
          style={{ zIndex: 2 }}
        >
          <TiltCard className={`relative overflow-hidden rounded-[3rem] p-10 md:p-20 border shadow-2xl ${isDark ? "bg-[#1a1a1a] border-zinc-700" : "bg-[#fafafa] border-zinc-200"}`}>
            <div
              className={`absolute -right-10 -top-20 text-[15rem] md:text-[25rem] font-black font-[family-name:var(--font-kanit)] italic leading-none transition-colors duration-700 pointer-events-none select-none ${isDark ? "text-white/[0.03]" : "text-black/[0.03]"}`}
            >
              02
            </div>
            <div className="relative z-10 max-w-3xl pointer-events-none">
              <p className="text-[#FFD700] uppercase tracking-widest font-bold mb-6 text-sm md:text-base">
                Phase 02 &mdash; The Strategy
              </p>
              <h3
                className={`text-5xl md:text-7xl font-black font-[family-name:var(--font-kanit)] mb-8 uppercase tracking-[0.01rem] transition-colors duration-700 ${isDark ? "text-white" : "text-zinc-900"}`}
              >
                Condensation
              </h3>
              <p
                className={`text-2xl md:text-3xl font-light leading-relaxed transition-colors duration-700 ${isDark ? "text-zinc-300" : "text-zinc-600"}`}
              >
                Turning vapor into substance. We take your abstract ambitions and
                condense them into a concrete, high-performance roadmap. We build
                the &ldquo;Cloud&rdquo; you will walk on.
              </p>
            </div>
          </TiltCard>
        </div>

        <div
          ref={phase3Ref}
          className={`sticky top-[15vh] md:top-[20vh] transition-colors duration-700 transform origin-top mt-[40vh]`}
          style={{ zIndex: 3 }}
        >
          <TiltCard className={`relative overflow-hidden rounded-[3rem] p-10 md:p-20 border shadow-2xl ${isDark ? "bg-[#222222] border-[#FFD700]/30" : "bg-[#f4f4f5] border-[#FFD700]/50"}`}>
            <div
              className={`absolute -right-10 -top-20 text-[15rem] md:text-[25rem] font-black font-[family-name:var(--font-kanit)] italic leading-none transition-colors duration-700 pointer-events-none select-none ${isDark ? "text-[#FFD700]/5" : "text-[#FFD700]/10"}`}
            >
              03
            </div>
            <div className="relative z-10 max-w-3xl pointer-events-none">
              <p className="text-[#FFD700] uppercase tracking-widest font-bold mb-6 text-sm md:text-base">
                Phase 03 &mdash; The Execution
              </p>
              <h3
                className={`text-5xl md:text-7xl font-black font-[family-name:var(--font-kanit)] mb-8 uppercase tracking-[0.01rem] transition-colors duration-700 ${isDark ? "text-white" : "text-zinc-900"}`}
              >
                The Stride
              </h3>
              <p
                className={`text-2xl md:text-3xl font-light leading-relaxed transition-colors duration-700 ${isDark ? "text-zinc-300" : "text-zinc-600"}`}
              >
                Consistent, intentional movement. We implement high-stakes habits
                and decision-making frameworks that ensure you maintain your
                momentum without ever looking down.
              </p>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
