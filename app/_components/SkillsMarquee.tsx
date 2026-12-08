"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const skills = [
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "CSS", icon: "css" },
  { name: "HTML", icon: "html" },
  { name: "Next.js", icon: "next" },
  { name: "JavaScript", icon: "js" },
  { name: "TypeScript", icon: "ts" },
  { name: "Zustand", icon: "zustand" },
  { name: "React", icon: "react" },
] as const;

type SkillIconType = (typeof skills)[number]["icon"];

function SkillIcon({ type }: { type: SkillIconType }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "tailwind":
      return (
        <svg {...common}>
          <path d="M5 13c2-5 5-7 9-5 2 1 3 3 4 5 2-5 5-7 9-5 2 1 3 3 4 5-2 5-5 7-9 5-2-1-3-3-4-5-2 5-5 7-9 5-2-1-3-3-4-5Z" />
        </svg>
      );

    case "react":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="2.5" />
          <ellipse cx="16" cy="16" rx="14" ry="5.5" />
          <ellipse
            cx="16"
            cy="16"
            rx="14"
            ry="5.5"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="14"
            ry="5.5"
            transform="rotate(120 16 16)"
          />
        </svg>
      );

    case "html":
    case "css":
      return (
        <svg {...common}>
          <path d="M7 3h18l-2 23-7 3-7-3L7 3Z" />
          <path
            d={
              type === "html"
                ? "M11 9h11M12 14h9M13 19h7"
                : "M11 9h11M12 14h8M13 19h6"
            }
          />
        </svg>
      );

    case "next":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" />
          <path d="M11 22V10l11 13M19 10v7" />
        </svg>
      );

    case "js":
    case "ts":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="26" height="26" rx="3" />
          <text
            x="16"
            y="22"
            textAnchor="middle"
            fontSize="13"
            fontWeight="bold"
            fill="currentColor"
            stroke="none"
          >
            {type.toUpperCase()}
          </text>
        </svg>
      );

    case "zustand":
      return (
        <svg {...common}>
          <path d="M9 12c0-4 3-7 7-7s7 3 7 7v7c0 3-3 5-7 5s-7-2-7-5v-7Z" />
          <circle cx="13" cy="14" r="1" fill="currentColor" />
          <circle cx="19" cy="14" r="1" fill="currentColor" />
          <path d="M13 19c2 2 4 2 6 0" />
        </svg>
      );

    default:
      return null;
  }
}

export default function SkillsMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const animation = gsap.to(track, {
        xPercent: -50,
        duration: 35,
        ease: "none",
        repeat: -1,
      });

      return () => animation.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      aria-label="Technologies and skills"
      className="relative mt-auto w-full overflow-hidden border-y border-border py-7"
    >
      <div ref={trackRef} className="flex w-max">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className={`flex shrink-0 items-center gap-10 px-6 sm:gap-20 sm:px-10 ${
              group === 1 ? "motion-reduce:hidden" : ""
            }`}
          >
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-4 whitespace-nowrap text-muted transition-colors duration-300 hover:text-primary"
              >
                <SkillIcon type={skill.icon} />

                <span className="text-lg font-semibold tracking-wide sm:text-xl">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
