"use client";

import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-[#FFD700] text-black shadow-[0_0_30px_rgba(255,215,0,0.3)] hover:scale-110 transition-transform flex items-center justify-center border-2 border-transparent hover:border-black"
      aria-label="Toggle Theme"
    >
      {isDark ? (
        <Sun size={24} strokeWidth={2} />
      ) : (
        <Moon size={24} strokeWidth={2} />
      )}
    </button>
  );
}
