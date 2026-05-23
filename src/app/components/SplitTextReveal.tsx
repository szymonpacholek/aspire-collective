"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  wordClassName?: string;
  charClassName?: string;
}

export default function SplitTextReveal({ text, className = "", delay = 0, wordClassName = "", charClassName = "" }: SplitTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chars = containerRef.current.querySelectorAll('.split-char');
    
    gsap.fromTo(chars, 
      { 
        y: 50,
        opacity: 0,
        rotateX: -90,
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.02,
        ease: "back.out(1.7)",
        delay: delay,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, [delay]);

  return (
    <div ref={containerRef} className={`${className} perspective-1000`}>
      {text.split(" ").map((word, wordIndex) => (
        <span key={wordIndex} className={`inline-block whitespace-nowrap overflow-hidden ${wordClassName}`} style={{ marginRight: '0.25em' }}>
          {word.split("").map((char, charIndex) => (
            <span key={charIndex} className={`split-char inline-block origin-bottom ${charClassName}`}>
              {char}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}
