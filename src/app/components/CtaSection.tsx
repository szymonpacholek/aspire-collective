"use client";

import { useRef } from "react";
import { useCtaAnimation } from "@/app/hooks/useCtaAnimation";
import { ArrowRight } from "lucide-react";

interface CtaSectionProps {
  isDark: boolean;
}

export default function CtaSection({ isDark }: CtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLSpanElement>(null);
  const stat2Ref = useRef<HTMLSpanElement>(null);
  const stat3Ref = useRef<HTMLSpanElement>(null);
  const ctaButtonRef = useRef<HTMLButtonElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useCtaAnimation({
    sectionRef,
    line1Ref,
    line2Ref,
    eyebrowRef,
    statsRef,
    stat1Ref,
    stat2Ref,
    stat3Ref,
    ctaButtonRef,
    dividerRef,
  });

  const bg = isDark ? "bg-[#020202]" : "bg-[#F5F4F0]";
  const eyebrowColor = isDark ? "text-[#FFD700]/60" : "text-[#c9a800]/80";
  const line1Color = isDark ? "text-white" : "text-zinc-900";
  const line2Stroke = isDark ? "#FFD700" : "#c9a800";
  const dividerColor = isDark ? "bg-zinc-800" : "bg-zinc-200";
  const statNumColor = isDark ? "text-white" : "text-zinc-900";
  const statLabelColor = isDark ? "text-zinc-600" : "text-zinc-400";
  const watermarkColor = isDark ? "text-white/[0.018]" : "text-black/[0.04]";
  const footerColor = isDark ? "text-zinc-800" : "text-zinc-300";
  const glowColor = isDark ? "bg-[#FFD700]/[0.04]" : "bg-[#FFD700]/[0.08]";
  const noiseOpacity = isDark ? "opacity-[0.04]" : "opacity-[0.025]";

  return (
    <section
      ref={sectionRef}
      className={`relative w-full min-h-screen ${bg} overflow-hidden flex flex-col`}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes spin-slow { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
        @keyframes pulse-ring { 0%,100% { transform: scale(1); opacity: 0.4; } 50% { transform: scale(1.08); opacity: 0.1; } }
        .animate-pulse-ring { animation: pulse-ring 3s ease-in-out infinite; }
      `,
        }}
      />

      {/* Noise texture */}
      <div
        className={`absolute inset-0 pointer-events-none z-[1] ${noiseOpacity}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "300px 300px",
        }}
      />

      {/* Radial glow */}
      <div
        className={`absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full ${glowColor} blur-[120px] pointer-events-none z-[1]`}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-28 pt-24 pb-12 relative z-10">
        {/* Eyebrow */}
        <div className="overflow-hidden mb-8">
          <p
            ref={eyebrowRef}
            className={`${eyebrowColor} uppercase tracking-[0.5em] text-[10px] font-bold font-[family-name:var(--font-kanit)]`}
          >
            The Final Step — Begin Your Ascent
          </p>
        </div>

        {/* Headline — reduced from 18vw to 11vw */}
        <div className="mb-0">
          <div className="overflow-hidden">
            <h2
              ref={line1Ref}
              className={`text-[13vw] md:text-[11vw] lg:text-[9vw] font-black font-[family-name:var(--font-kanit)] italic uppercase leading-[0.88] ${line1Color}`}
            >
              Walk On
            </h2>
          </div>
          <div className="overflow-hidden">
            <h2
              ref={line2Ref}
              className="text-[13vw] md:text-[11vw] lg:text-[9vw] font-black font-[family-name:var(--font-kanit)] italic uppercase leading-[0.88]"
              style={{
                WebkitTextStroke: `2px ${line2Stroke}`,
                color: "transparent",
              }}
            >
              Clouds.
            </h2>
          </div>
        </div>

        {/* Divider */}
        <div
          ref={dividerRef}
          className={`w-full h-px ${dividerColor} mt-14 mb-14`}
        />

        {/* Bottom row */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-16">
          {/* Stats */}
          <div
            ref={statsRef}
            className="flex flex-col sm:flex-row gap-12 sm:gap-20"
          >
            <div>
              <div
                className={`text-5xl md:text-6xl font-black font-[family-name:var(--font-kanit)] ${statNumColor} leading-none mb-2 tabular-nums`}
              >
                <span ref={stat1Ref}>200</span>
                <span className="text-[#FFD700]">+</span>
              </div>
              <p
                className={`${statLabelColor} uppercase tracking-[0.25em] text-[10px] font-bold mt-1`}
              >
                Leaders Elevated
              </p>
            </div>
            <div>
              <div
                className={`text-5xl md:text-6xl font-black font-[family-name:var(--font-kanit)] ${statNumColor} leading-none mb-2 tabular-nums`}
              >
                <span ref={stat2Ref}>98</span>
                <span className="text-[#FFD700]">%</span>
              </div>
              <p
                className={`${statLabelColor} uppercase tracking-[0.25em] text-[10px] font-bold mt-1`}
              >
                Client Satisfaction
              </p>
            </div>
            <div>
              <div
                className={`text-5xl md:text-6xl font-black font-[family-name:var(--font-kanit)] ${statNumColor} leading-none mb-2 tabular-nums`}
              >
                <span ref={stat3Ref}>3</span>
                <span className="text-[#FFD700] text-3xl font-black ml-1">
                  mo
                </span>
              </div>
              <p
                className={`${statLabelColor} uppercase tracking-[0.25em] text-[10px] font-bold mt-1`}
              >
                Average Transformation
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col items-center gap-4 shrink-0">
            <div className="relative group mt-4">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FFD700] to-[#c9a800] rounded-full blur opacity-20 group-hover:opacity-60 transition duration-500 group-hover:duration-300"></div>
              <button
                ref={ctaButtonRef}
                className={`relative px-10 py-5 rounded-full flex items-center gap-6 border transition-all duration-500 font-[family-name:var(--font-kanit)] uppercase tracking-widest font-bold overflow-hidden cursor-pointer ${isDark ? 'bg-black text-white border-zinc-800 hover:border-zinc-600' : 'bg-white text-zinc-900 border-zinc-200 hover:border-zinc-300'}`}
              >
                <span className="relative z-10 flex flex-col items-start text-left">
                  <span className="text-[10px] text-[#FFD700] tracking-[0.2em] mb-1">Begin</span>
                  <span className="text-xl md:text-2xl tracking-widest leading-none">The Ascent</span>
                </span>
                <span className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD700] text-black group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                  <ArrowRight size={24} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
            </div>
            <p
              className={`${statLabelColor} text-xs uppercase tracking-widest font-bold text-center`}
            >
              No commitment required
            </p>
          </div>
        </div>
      </div>

      {/* Giant background watermark */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none z-0">
        <p
          className={`text-[22vw] font-black font-[family-name:var(--font-kanit)] italic uppercase leading-none ${watermarkColor} whitespace-nowrap -mb-[4vw] pl-4`}
        >
          ASPIRE
        </p>
      </div>

      {/* Bottom label strip */}
      <div className="relative z-10 px-8 md:px-16 lg:px-28 pb-10 flex items-center justify-between">
        <span
          className={`${footerColor} text-xs uppercase tracking-[0.3em] font-bold font-[family-name:var(--font-kanit)]`}
        >
          Aspire Collective © {new Date().getFullYear()}
        </span>
        <span
          className={`${footerColor} text-xs uppercase tracking-[0.3em] font-bold`}
        >
          The Cloud Walking Method
        </span>
      </div>
    </section>
  );
}
