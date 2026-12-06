"use client";

import Link from "next/link";
import ParticleField from "./ParticleField";
import TypingName from "./TypingName";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-start overflow-hidden bg-background px-6 pt-40 text-center">
      <ParticleField />

      <div className="relative z-10 flex flex-col items-center">
        <p className="mb-4 text-lg font-medium tracking-widest text-muted">
          Hello, I'm
        </p>

        <TypingName />

        <p className="mt-5 text-xs tracking-wide text-muted sm:text-sm md:text-base">
          Frontend Developer
          <span className="mx-2 text-primary">•</span>
          React Enthusiast
          <span className="mx-2 text-primary">•</span>
          Responsive Design
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          {/* Start Playing */}
          <Link
            href="/game"
            className="group flex items-center gap-3 rounded-xl bg-linear-to-r from-primary-light to-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-(color:--shadow-primary) transition-all duration-300 hover:-translate-y-1 hover:brightness-110 active:scale-95"
          >
            Start Playing
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>

          {/* Just Explore */}
          <Link
            href="/explore"
            className="group flex items-center gap-3 rounded-xl border border-primary/30 bg-foreground/5 px-8 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary/10 hover:text-primary active:scale-95"
          >
            Just Explore
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
