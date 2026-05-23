"use client";

import { Testimonial } from "@/app/lib/data";

interface TestimonialsSectionProps {
  isDark: boolean;
  testimonialsList: Testimonial[];
}

export default function TestimonialsSection({
  isDark,
  testimonialsList,
}: TestimonialsSectionProps) {
  return (
    <section
      className={`py-40 relative overflow-hidden transition-colors duration-300 ${isDark ? "bg-[#0a0a0a]" : "bg-zinc-100/50"}`}
    >
      <div className="max-w-7xl mx-auto px-8 mb-20 text-center md:text-left">
        <h3
          className={`text-sm font-bold tracking-[0.01rem] uppercase mb-4 transition-colors duration-300 ${isDark ? "text-[#FFD700]" : "text-zinc-500"}`}
        >
          Echoes of the Ascent
        </h3>
        <h2
          className={`text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-kanit)] tracking-[0.01rem] transition-colors duration-300 ${isDark ? "text-white" : "text-zinc-900"}`}
        >
          Proof of Elevation.
        </h2>
      </div>

      {/* Infinite Marquee Container */}
      <div className="overflow-hidden pb-24 pt-8 w-full relative">
        {/* Fade gradients for edges */}
        <div
          className={`absolute left-0 top-0 bottom-0 w-16 md:w-32 z-20 pointer-events-none bg-gradient-to-r ${isDark ? "from-[#0a0a0a]" : "from-[#F3F4F6]"} to-transparent transition-colors duration-300`}
        ></div>
        <div
          className={`absolute right-0 top-0 bottom-0 w-16 md:w-32 z-20 pointer-events-none bg-gradient-to-l ${isDark ? "from-[#0a0a0a]" : "from-[#F3F4F6]"} to-transparent transition-colors duration-300`}
        ></div>

        <div className="animate-marquee flex w-max group/marquee">
          {/* Render the list twice for seamless loop */}
          {[0, 1].map((setIndex) => (
            <div
              key={setIndex}
              className="flex gap-8 px-4 md:gap-12 md:px-6 shrink-0"
            >
              {testimonialsList.map((t, i) => (
                <div
                  key={i}
                  className={`shrink-0 w-[85vw] md:w-[600px] p-8 md:p-14 rounded-[2.5rem] border relative flex flex-col justify-between hover:-translate-y-2 transition-all duration-500 ${
                    isDark
                      ? "bg-black shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border-zinc-800 hover:border-zinc-700 hover:shadow-[0_20px_60px_-15px_rgba(255,215,0,0.1)]"
                      : "bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border-zinc-200/50 hover:shadow-xl"
                  }`}
                >
                  <div>
                    <span
                      className={`absolute top-6 left-8 text-8xl font-serif text-[#FFD700] leading-none font-black transition-opacity duration-300 ${isDark ? "opacity-20" : "opacity-40"}`}
                    >
                      &ldquo;
                    </span>
                    <h4
                      className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-6 mt-8 font-[family-name:var(--font-kanit)] relative z-10 leading-tight transition-colors duration-300 ${isDark ? "text-white" : "text-zinc-900"}`}
                    >
                      {t.quote}
                    </h4>
                    <p
                      className={`text-base md:text-lg mb-12 leading-relaxed relative z-10 font-light transition-colors duration-300 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}
                    >
                      {t.ctx}
                    </p>
                  </div>
                  <div
                    className={`border-t pt-8 mt-auto flex items-center transition-colors duration-300 ${isDark ? "border-zinc-800" : "border-zinc-100"}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full grayscale mr-4 overflow-hidden border transition-colors duration-300 ${isDark ? "bg-zinc-800 border-zinc-700" : "bg-zinc-200 border-zinc-300"}`}
                    >
                      <img
                        src={`https://api.dicebear.com/7.x/notionists/svg?seed=${t.name}&backgroundColor=${isDark ? "18181b" : "f4f4f5"}`}
                        alt={t.name}
                        className={`w-full h-full object-cover transition-opacity duration-300 ${isDark ? "opacity-80" : "opacity-100"}`}
                      />
                    </div>
                    <div>
                      <p
                        className={`font-bold text-lg transition-colors duration-300 ${isDark ? "text-white" : "text-zinc-900"}`}
                      >
                        {t.name}
                      </p>
                      <p
                        className={`text-sm transition-colors duration-300 ${isDark ? "text-zinc-500" : "text-zinc-400"}`}
                      >
                        {t.title}, {t.co}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
