"use client";

import { RefObject } from "react";
import { useMethodAnimation } from "@/app/hooks/useMethodAnimation";

interface MethodSectionProps {
  isDark: boolean;
  text1: string[];
  text2: string[];
  methodSectionRef: RefObject<HTMLDivElement | null>;
  cloudRef: RefObject<SVGSVGElement | null>;
}

export default function MethodSection({ isDark, text1, text2, methodSectionRef, cloudRef }: MethodSectionProps) {
  useMethodAnimation({ methodSectionRef, cloudRef });

  return (
    <section className="method-section-anchor pt-8 pb-24 px-8 max-w-5xl mx-auto flex flex-col relative" ref={methodSectionRef}>
      <svg
        ref={cloudRef}
        className={`absolute top-0 right-0 w-[1000px] h-[1000px] -translate-y-10 translate-x-32 pointer-events-none -z-10 transition-colors duration-300 ${isDark ? "text-zinc-800/40" : "text-zinc-200/60"}`}
        viewBox="0 0 400 400"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="naturalCloud" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="15" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <g filter="url(#naturalCloud)">
          <path d="M120 180 C 120 120, 200 120, 220 160 C 260 140, 320 180, 300 220 C 340 250, 310 300, 270 290 C 250 320, 180 320, 160 280 C 120 290, 80 250, 100 210 C 70 180, 90 140, 120 180 Z" />
          <path
            d="M180 150 C 180 90, 260 90, 280 130 C 320 110, 380 150, 360 190 C 400 220, 370 270, 330 260 C 310 290, 240 290, 220 250 C 180 260, 140 220, 160 180 C 130 150, 150 110, 180 150 Z"
            opacity="0.6"
            transform="translate(-40, 20) scale(0.9)"
          />
        </g>
      </svg>

      <div className="w-24 h-1 bg-[#FFD700] mb-12 method-heading-reveal" />

      <h2 className={`text-4xl md:text-6xl lg:text-8xl font-[family-name:var(--font-kanit)] font-black italic tracking-[0.01rem] mb-16 uppercase method-heading-reveal transition-colors duration-300 ${isDark ? "text-white" : "text-zinc-900"}`}>
        The Cloud
        <br />
        Walking Method
      </h2>

      <div className={`space-y-10 text-xl md:text-2xl lg:text-3xl font-[family-name:var(--font-inter)] leading-relaxed font-light max-w-4xl transition-colors duration-300 ${isDark ? "text-zinc-300" : "text-zinc-800"}`} id="method-copy">
        <p>
          {text1.map((word, i) => (
            <span key={i} className="mist-word inline-block mr-[0.25em]">{word}</span>
          ))}
        </p>
        <p>
          {text2.map((word, i) => (
            <span key={i} className="mist-word inline-block mr-[0.25em]">{word}</span>
          ))}
        </p>
      </div>

      <div className="mt-16 method-heading-reveal">
        <button
          onClick={() => document.querySelector(".pricing-section")?.scrollIntoView({ behavior: "smooth" })}
          className="group bg-[#FFD700] text-black font-bold text-lg px-10 py-5 rounded-full shadow-[0_10px_30px_rgba(255,215,0,0.2)] hover:shadow-[0_15px_40px_rgba(255,215,0,0.4)] transition-all duration-300 uppercase tracking-[0.01rem] font-[family-name:var(--font-kanit)] flex items-center gap-3 cursor-pointer hover:scale-105"
        >
          <span>Begin Your Elevation</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1 text-xl">→</span>
        </button>
      </div>
    </section>
  );
}
