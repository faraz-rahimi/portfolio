"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TypingName() {
  const nameRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nameElement = nameRef.current;
    const cursorElement = cursorRef.current;

    if (!nameElement || !cursorElement) return;

    const name = "Faraz Rahimi";
    const animationKey = "hero-name-typed";

    if (sessionStorage.getItem(animationKey)) {
      nameElement.textContent = name;
      cursorElement.style.opacity = "0";
      return;
    }

    nameElement.textContent = "";

    const typing = { progress: 0 };

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem(animationKey, "true");
        },
      });

      timeline.to(typing, {
        progress: name.length,
        duration: 2.2,
        ease: "none",
        onUpdate: () => {
          const currentLength = Math.floor(typing.progress);
          nameElement.textContent = name.slice(0, currentLength);
        },
      });

      gsap.to(cursorElement, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
      <span
        ref={nameRef}
        className="
          bg-linear-to-r
          from-primary-light
          via-primary
          to-accent
          bg-clip-text
          text-transparent
        "
      />

      <span ref={cursorRef} className="ml-1 inline-block text-primary">
        |
      </span>
    </h1>
  );
}
