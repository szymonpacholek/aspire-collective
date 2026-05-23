"use client";

import { RefObject } from "react";
import { useHeroAnimation } from "@/app/hooks/useHeroAnimation";
import { ChevronDown } from "lucide-react";
import Noise from "./Noise";

interface HeroSectionProps {
  isDark: boolean;
  containerRef: RefObject<HTMLDivElement | null>;
  portalContentRef: RefObject<HTMLDivElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  maskCircleRef: RefObject<SVGCircleElement | null>;
  visualTextGroupRef: RefObject<SVGGElement | null>;
  visualZoomTargetRef: RefObject<SVGTSpanElement | null>;
  eyebrowRef: RefObject<SVGTextElement | null>;
  chevronRef: RefObject<HTMLDivElement | null>;
  noiseOverlayRef: RefObject<HTMLDivElement | null>;
}

export default function HeroSection({
  isDark,
  containerRef,
  portalContentRef,
  videoRef,
  maskCircleRef,
  visualTextGroupRef,
  visualZoomTargetRef,
  eyebrowRef,
  chevronRef,
  noiseOverlayRef,
}: HeroSectionProps) {
  useHeroAnimation({
    containerRef,
    videoRef,
    visualTextGroupRef,
    visualZoomTargetRef,
    maskCircleRef,
    eyebrowRef,
    portalContentRef,
    noiseOverlayRef,
  });

  return (
    <div className="h-[400vh] w-full relative" ref={containerRef}>
      <div
        className="sticky top-0 h-[100dvh] w-full flex items-center justify-center"
        style={{ zIndex: 10 }}
      >
        <div
          className={`absolute inset-0 w-full h-full transition-colors duration-700 ${isDark ? "bg-black text-white" : "bg-[#F9F9F9] text-zinc-900"}`}
          style={{ zIndex: 0, pointerEvents: "auto" }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <div
              ref={portalContentRef}
              className="text-center px-8 max-w-4xl"
              style={{ opacity: 0 }}
            >
              <p className="text-[#FFD700] uppercase tracking-[0.3em] font-bold text-sm mb-6 font-[family-name:var(--font-kanit)]">
                The System That Changes Everything
              </p>
              <h2
                className={`text-5xl md:text-8xl font-[family-name:var(--font-kanit)] font-black italic tracking-tight uppercase leading-none mb-6 ${isDark ? "text-white" : "text-zinc-900"}`}
              >
                Stop Dreaming.
                <br />
                <span className="text-[#FFD700]">Start Ascending.</span>
              </h2>
              <p
                className={`text-lg md:text-xl font-light mb-10 max-w-xl mx-auto leading-relaxed ${isDark ? "text-zinc-400" : "text-zinc-500"}`}
              >
                The Cloud Walking Method transforms bold visions into
                unstoppable momentum — one strategic stride at a time.
              </p>
              <button
                onClick={() =>
                  document
                    .querySelector(".method-section-anchor")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group inline-flex items-center gap-3 bg-[#FFD700] text-black font-bold text-base px-10 py-5 rounded-full shadow-[0_10px_40px_rgba(255,215,0,0.35)] hover:shadow-[0_15px_50px_rgba(255,215,0,0.55)] transition-all duration-300 uppercase tracking-widest font-[family-name:var(--font-kanit)] hover:scale-105 cursor-pointer"
              >
                <span>Discover The Method</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1 text-xl">
                  ↓
                </span>
              </button>
            </div>
          </div>
        </div>

        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          style={{ zIndex: 5 }}
        >
          <defs>
            <mask id="videoMask">
              <rect
                x="-1000"
                y="-1000"
                width="4000"
                height="4000"
                fill="white"
              />
              <circle
                ref={maskCircleRef}
                cx="1060"
                cy="540"
                r="0"
                fill="black"
              />
            </mask>
          </defs>
          <g mask="url(#videoMask)">
            <foreignObject x="0" y="0" width="1920" height="1080">
              <video
                ref={videoRef}
                src="/character-walking.mp4"
                muted
                playsInline
                preload="auto"
                style={{
                  width: "1920px",
                  height: "1080px",
                  objectFit: "cover",
                }}
              />
            </foreignObject>
          </g>
        </svg>

        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          style={{ zIndex: 20 }}
        >
          <text
            ref={eyebrowRef}
            x="960"
            y="430"
            dy="0.35em"
            textAnchor="middle"
            fill="#FFD700"
            className="font-[family-name:var(--font-kanit)]"
            fontSize="48"
            style={{ fontWeight: 700, letterSpacing: "0.05em" }}
          >
            DON&apos;T BE AFRAID TO HAVE
          </text>
          <g ref={visualTextGroupRef} style={{ willChange: "transform" }}>
            <text
              x="960"
              y="540"
              dy="0.35em"
              textAnchor="middle"
              className="font-[family-name:var(--font-kanit)]"
              fontSize="240"
              style={{
                fontWeight: 900,
                fontStyle: "italic",
                letterSpacing: "0.08em",
              }}
            >
              HIGH H<tspan ref={visualZoomTargetRef}>O</tspan>PES
            </text>
          </g>
        </svg>

        <div ref={noiseOverlayRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 25 }}>
          <Noise
            patternSize={170}
            patternScaleX={1.6}
            patternScaleY={1.7}
            patternRefreshInterval={2}
            patternAlpha={15}
          />
        </div>

        <div
          ref={chevronRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center justify-center pointer-events-none animate-bounce"
        >
          <ChevronDown
            size={32}
            strokeWidth={2}
            className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          />
        </div>
      </div>
    </div>
  );
}
