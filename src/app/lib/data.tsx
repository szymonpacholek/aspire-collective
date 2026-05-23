import { ReactNode } from "react";

export interface Milestone {
  subtitle: string;
  title: string;
  text: string;
  icon: ReactNode;
}

export interface Testimonial {
  quote: string;
  ctx: string;
  name: string;
  title: string;
  co: string;
}

export const testimonialsList: Testimonial[] = [
  {
    quote: "From tactical burnout to visionary clarity in 3 months.",
    ctx: "I had the high hopes, but I lacked the ground. The Cloud Walking Method gave me the specific steps to lead my team through our most volatile quarter yet.",
    name: "Sarah Jenkins",
    title: "VP of Product",
    co: "TechFlow Inc.",
  },
  {
    quote: "A masterclass in strategic elevation.",
    ctx: "We stopped reacting to the market and started defining it. The tactical precision implemented here is second to none.",
    name: "Marcus Cole",
    title: "CEO",
    co: "Horizon Capital",
  },
  {
    quote: "Moving forward with absolute certainty.",
    ctx: "In an environment where others saw no ground, we built a solid foundation. The momentum we've gained is undeniable.",
    name: "Elena Rostova",
    title: "Founder",
    co: "Ascend Dynamics",
  },
  {
    quote: "Clarity at 30,000 feet.",
    ctx: "The method stripped away the noise and gave us a direct line of sight to our biggest objectives. Unparalleled impact.",
    name: "David Chen",
    title: "Managing Partner",
    co: "Venture Elite",
  },
];

export const milestones: Milestone[] = [
  {
    subtitle: "Week 1",
    title: "Uncovering the Blueprint",
    text: "We start by auditing your current habits, breaking down your limiting beliefs, and setting a crystal-clear vision of the 2.0 version of you. You will walk away knowing exactly what's been holding you back.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    subtitle: "Weeks 2-4",
    title: "Reprogramming Your Systems",
    text: "Motivation fades, but systems scale. We will build rock-solid daily routines, optimize your environment, and implement the high-performance habits needed to put your success on autopilot.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    subtitle: "Month 2",
    title: "Breaking the Plateau",
    text: "This is where the magic happens. As your new habits compound, you'll start experiencing deeper focus, higher energy levels, and tangible results in your personal and professional life.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
  {
    subtitle: "Month 3+",
    title: "The New Baseline",
    text: "You are no longer managing your mindset; you have transformed your identity. You will graduate from the program with the tools, resilience, and unshakeable confidence to navigate any future challenge independently.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />
      </svg>
    ),
  },
];

export const methodText1 =
  `Most people are afraid to dream big because they don't have the groundwork. The Cloud Walking Method is a proprietary strategic system created for leaders and visionaries who dare to have "high hopes" but the legal foundations by turning them into reality.`.split(
    " ",
  );

export const methodText2 =
  `Our processing method condenses grand, abstract visions into accessible, high-performance workflows. We teach you how to navigate the environment, stakes, and safety with the same frequency as walking on solid ground. It doesn't exist – it provides an architecture for success that allows you to walk where other applications only find empty space.`.split(
    " ",
  );
