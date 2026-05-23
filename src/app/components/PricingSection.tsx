"use client";

import { usePricingAnimation } from "@/app/hooks/usePricingAnimation";

interface PricingSectionProps {
  isDark: boolean;
}

export default function PricingSection({ isDark }: PricingSectionProps) {
  usePricingAnimation();

  return (
    <section className={`pricing-section py-40 px-8 relative overflow-hidden transition-colors duration-300 ${isDark ? "bg-[#050505]" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h3 className={`text-sm font-bold tracking-[0.01rem] uppercase mb-4 transition-colors duration-300 ${isDark ? "text-[#FFD700]" : "text-zinc-500"}`}>
            Investment
          </h3>
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-kanit)] tracking-[0.01rem] transition-colors duration-300 ${isDark ? "text-white" : "text-zinc-900"}`}>
            The Value of Ascent.
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-stretch justify-center">
          <div className={`pricing-card group flex flex-col justify-between w-full max-w-md lg:w-1/3 py-10 px-8 lg:py-16 lg:px-10 rounded-[3rem] border transition-all duration-500 lg:mt-12 hover:-translate-y-4 hover:scale-[1.02] hover:shadow-2xl min-h-[500px] lg:min-h-[600px] ${isDark ? "bg-[#111111] border-zinc-800 hover:border-zinc-600 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]" : "bg-zinc-50 border-zinc-200 hover:border-zinc-400 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]"}`}>
            <div>
              <h4 className={`text-2xl font-black uppercase tracking-[0.01rem] mb-2 font-[family-name:var(--font-kanit)] ${isDark ? "text-white" : "text-black"}`}>Base Camp</h4>
              <div className={`text-4xl font-light mb-12 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>$2,500</div>
              <ul className={`space-y-4 mb-16 font-light ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                {["Core strategy mapping", "2-week sprint execution", "Basic brand alignment"].map((item) => (
                  <li key={item} className="flex gap-3 items-center">
                    <span className="text-[#FFD700] transition-transform duration-300 group-hover:scale-125">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <button className={`w-full py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all duration-300 border mt-auto cursor-pointer ${isDark ? "border-zinc-700 group-hover:bg-zinc-800 text-white group-hover:border-zinc-500" : "border-zinc-300 group-hover:bg-zinc-200 text-black group-hover:border-zinc-400"}`}>
              Begin Journey
            </button>
          </div>

          <div className={`pricing-card group flex flex-col justify-between w-full max-w-md lg:w-1/3 py-10 px-8 lg:py-16 lg:px-10 rounded-[3rem] border-2 transition-all duration-500 relative hover:-translate-y-4 lg:-translate-y-8 lg:hover:-translate-y-12 hover:scale-[1.05] shadow-2xl min-h-[500px] lg:min-h-[600px] z-10 ${isDark ? "bg-black border-[#FFD700]/50 hover:border-[#FFD700] shadow-[0_20px_50px_rgba(255,215,0,0.15)] hover:shadow-[0_0_80px_rgba(255,215,0,0.3)]" : "bg-white border-[#FFD700] hover:shadow-[0_0_80px_rgba(255,215,0,0.4)]"}`}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFD700] text-black text-xs font-bold uppercase tracking-widest py-2 px-6 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">Most Popular</div>
            <div>
              <h4 className={`text-3xl font-black uppercase tracking-[0.01rem] mb-2 font-[family-name:var(--font-kanit)] ${isDark ? "text-white" : "text-black"}`}>The Summit</h4>
              <div className={`text-5xl font-light mb-12 transition-colors duration-300 group-hover:text-[#FFD700] ${isDark ? "text-white" : "text-black"}`}>$7,500</div>
              <ul className={`space-y-4 mb-16 font-light ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                {["Full 3-phase execution", "Custom digital ecosystem", "Awwwards-level design", "GSAP interactive animations"].map((item) => (
                  <li key={item} className="flex gap-3 items-center">
                    <span className="text-[#FFD700] transition-transform duration-300 group-hover:scale-125">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <button className="w-full py-5 rounded-full font-bold uppercase tracking-widest text-sm bg-[#FFD700] text-black hover:shadow-[0_0_40px_rgba(255,215,0,0.6)] hover:scale-105 hover:bg-white transition-all duration-300 mt-auto cursor-pointer">
              Claim The Peak
            </button>
          </div>

          <div className={`pricing-card group flex flex-col justify-between w-full max-w-md lg:w-1/3 py-10 px-8 lg:py-16 lg:px-10 rounded-[3rem] border transition-all duration-500 lg:mt-12 hover:-translate-y-4 hover:scale-[1.02] hover:shadow-2xl min-h-[500px] lg:min-h-[600px] ${isDark ? "bg-[#111111] border-zinc-800 hover:border-zinc-600 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]" : "bg-zinc-50 border-zinc-200 hover:border-zinc-400 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]"}`}>
            <div>
              <h4 className={`text-2xl font-black uppercase tracking-[0.01rem] mb-2 font-[family-name:var(--font-kanit)] ${isDark ? "text-white" : "text-black"}`}>Expedition</h4>
              <div className={`text-4xl font-light mb-12 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>Custom</div>
              <ul className={`space-y-4 mb-16 font-light ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                {["Enterprise architecture", "Multi-platform integration", "Dedicated 24/7 team", "Lifetime VIP support"].map((item) => (
                  <li key={item} className="flex gap-3 items-center">
                    <span className="text-[#FFD700] transition-transform duration-300 group-hover:scale-125">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <button className={`w-full py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all duration-300 border mt-auto cursor-pointer ${isDark ? "border-zinc-700 group-hover:bg-zinc-800 text-white group-hover:border-zinc-500" : "border-zinc-300 group-hover:bg-zinc-200 text-black group-hover:border-zinc-400"}`}>
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
