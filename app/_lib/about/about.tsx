
"use client";

import { useState } from "react";
import { Code2, Layers3, Palette } from "lucide-react";

const areas = [
  {
    id: "react",
    title: "React Development",
    description:
      "Building reusable components and interactive interfaces with React, TypeScript, and modern frontend tools.",
    icon: Code2,
  },
  {
    id: "next",
    title: "Next.js",
    description:
      "Working with App Router, Server Components, routing, and modern Next.js architecture.",
    icon: Layers3,
  },
  {
    id: "ui",
    title: "UI & Styling",
    description:
      "Creating responsive and clean interfaces with Tailwind CSS and thoughtful user experience.",
    icon: Palette,
  },
];

export default function AboutContent() {
  const [activeArea, setActiveArea] = useState("react");

  const selectedArea =
    areas.find((area) => area.id === activeArea) ?? areas[0];

  const ActiveIcon = selectedArea.icon;

  return (
    <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">

      {/* Introduction */}
      <section className="flex flex-col gap-4 sm:gap-5">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary sm:text-sm">
          About Me
        </span>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Hi, I&apos;m Faraz.
        </h1>

        <p className="max-w-lg text-sm leading-7 text-muted sm:text-base">
          I&apos;m a growing mid-level frontend developer focused on building
          modern, responsive, and user-friendly web experiences.

          <br />
          <br />

          I mainly work with React, Next.js, TypeScript, and Tailwind CSS.
          I&apos;m constantly improving my skills and turning ideas into real
          products.
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {["React", "Next.js", "TypeScript", "Tailwind CSS"].map(
            (skill) => (
              <span
                key={skill}
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted"
              >
                {skill}
              </span>
            ),
          )}
        </div>
      </section>

      {/* Interactive Card */}
      <section className="w-full rounded-2xl border border-border bg-background/70 p-4 shadow-lg backdrop-blur-sm sm:p-6 lg:p-7">

        <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
          <div>
            <p className="text-sm font-semibold text-foreground sm:text-base">
              What I Work With
            </p>

            <p className="mt-1 text-xs text-muted">
              Explore my main areas
            </p>
          </div>

          <span className="flex shrink-0 items-center gap-2 text-xs text-green-500">
            <span className="size-2 animate-pulse rounded-full bg-green-500" />
            Live
          </span>
        </div>

        {/* Area Selector */}
        <div className="mb-5 flex flex-wrap gap-2 sm:mb-6">
          {areas.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => setActiveArea(area.id)}
              aria-pressed={activeArea === area.id}
              className={`min-h-10 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeArea === area.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted hover:text-foreground"
              }`}
            >
              {area.title}
            </button>
          ))}
        </div>

        {/* Selected Area */}
        <div
          className="min-h-36 rounded-xl border border-border bg-muted/5 p-4 sm:p-5"
          aria-live="polite"
        >
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <ActiveIcon size={22} />
            </div>

            <h2 className="text-sm font-semibold text-foreground sm:text-base">
              {selectedArea.title}
            </h2>
          </div>

          <p className="text-sm leading-6 text-muted">
            {selectedArea.description}
          </p>
        </div>

        <p className="mt-4 text-xs text-muted sm:mt-5">
          Always learning. Always building.
        </p>

      </section>
    </div>
  );
}
