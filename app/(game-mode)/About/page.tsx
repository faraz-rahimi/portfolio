"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ResetMissions from "@/app/_components/ResetMissons";
import { Code2, Layers3, Palette, Check, ArrowRight } from "lucide-react";

import ProgressBar from "../../_components/ProgressBar";
import { useMissionStore } from "../../_store/Misson";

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

export default function About() {
  const router = useRouter();

  const [activeArea, setActiveArea] = useState("react");

  const completed = useMissionStore((state) =>
    state.missions.some(
      (mission) => mission.id === "about" && mission.completed,
    ),
  );

  const completeMission = useMissionStore((state) => state.completeMission);

  const selectedArea = areas.find((area) => area.id === activeArea)!;

  const ActiveIcon = selectedArea.icon;

  const handleNextMission = () => {
    if (!completed) {
      completeMission("about");
    }

    router.push("/Skills");
  };

  return (
    <main className="flex min-h-svh items-center justify-center px-4 pb-8 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8">
      <div className="w-full max-w-6xl">
        {/* Reset Progress */}
        <div className="mb-6 flex w-full justify-start">
          <ResetMissions />
        </div>

        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-14">
          {/* Introduction */}
          <div className="flex flex-col gap-4 bg-background sm:gap-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary sm:text-sm">
              About Me
            </span>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Hi, I'm Faraz.
            </h1>

            <p className="max-w-lg text-sm leading-7 text-muted sm:text-base">
              I'm a growing mid-level frontend developer focused on building
              modern, responsive, and user-friendly web experiences.
              <br />
              <br />I mainly work with React, Next.js, TypeScript, and Tailwind
              CSS. I'm constantly improving my skills and turning ideas into
              real products.
            </p>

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
          </div>

          {/* Interactive Card */}
          <div className="w-full rounded-2xl border border-border bg-background/70 p-4 shadow-lg backdrop-blur-sm sm:p-6 lg:p-7">
            <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
              <div>
                <p className="text-sm font-semibold text-foreground sm:text-base">
                  What I Work With
                </p>

                <p className="mt-1 text-xs text-muted">Explore my main areas</p>
              </div>

              <span className="flex shrink-0 items-center gap-2 text-xs text-green-500">
                <span className="size-2 animate-pulse rounded-full bg-green-500" />
                Live
              </span>
            </div>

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

            <div
              className="min-h-32 rounded-xl border border-border bg-muted/5 p-4 sm:p-5"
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
          </div>
        </div>

        {/* Next Mission */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={handleNextMission}
            className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            {completed ? "Next Mission" : "Complete Mission"}

            {completed ? <ArrowRight size={15} /> : <Check size={15} />}
          </button>
        </div>
      </div>

      <ProgressBar />
    </main>
  );
}
