"use client";

interface FooterProps {
  isDark: boolean;
}

export default function Footer({ isDark }: FooterProps) {
  return (
    <footer
      className={`border-t transition-colors duration-300 ${isDark ? "border-zinc-800 bg-black text-zinc-400" : "border-zinc-200 bg-[#F9F9F9] text-zinc-500"} py-12 px-8 relative z-20`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span
            className={`text-2xl font-black font-[family-name:var(--font-kanit)] ${isDark ? "text-white" : "text-black"}`}
          >
            ASPIRE
          </span>
          <span className="text-xl font-light">Collective</span>
        </div>
        <div className="flex gap-8 text-sm uppercase tracking-widest font-semibold">
          <a href="#" className="hover:text-[#FFD700] transition-colors">
            Method
          </a>
          <a href="#" className="hover:text-[#FFD700] transition-colors">
            Results
          </a>
          <a href="#" className="hover:text-[#FFD700] transition-colors">
            Contact
          </a>
        </div>
        <div className="text-sm">
          &copy; {new Date().getFullYear()} Aspire Collective. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
