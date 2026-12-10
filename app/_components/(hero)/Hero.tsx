"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import SkillsMarquee from "./SkillsMarquee";
import TypingName from "./TypingName";

export default function Hero() {
  return (
    <section className="relative flex-1 flex min-h-auto flex-col items-center justify-center overflow-hidden mt-10  px-5 pb-12 pt-28 text-center sm:px-6 sm:pb-16 sm:pt-32">
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center">
        <p className="mb-3 text-base font-medium tracking-widest text-muted sm:mb-4 sm:text-lg">
          Hello, I&apos;m
        </p>

        <div className="w-full">
          <TypingName />
        </div>

        <p className="mt-4 max-w-xl text-xs leading-relaxed tracking-wide text-muted sm:mt-5 sm:text-sm md:text-base">
          Frontend Developer
          <span className="mx-2 text-primary">•</span>
          React Enthusiast
          <span className="mx-2 text-primary">•</span>
          Responsive Design
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 min-[380px]:flex-row sm:mt-14 sm:gap-4">
          {/* Start Playing */}
          <Link
            href="/About"
            className="group flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-primary-light to-primary mt-10 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-(color:--shadow-primary) transition-all duration-300 hover:-translate-y-1 hover:brightness-110 active:scale-95 min-[380px]:w-auto sm:px-8"
          >
            Start Playing
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
      <br />
      <SkillsMarquee />
    </section>
  );
}
