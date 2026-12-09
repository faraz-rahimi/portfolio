"use client";

import { useRouter } from "next/navigation";
import ResetMissions from "@/app/_components/ResetMissons";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";

import ProgressBar from "@/app/_components/ProgressBar";
import { useMissionStore } from "@/app/_store/Misson";

import SkillsContent from "../../_lib/skills/skills";

export default function MissionSkills() {
  const router = useRouter();

  const completed = useMissionStore((state) =>
    state.missions.some(
      (mission) => mission.id === "skills" && mission.completed,
    ),
  );

  const completeMission = useMissionStore((state) => state.completeMission);

  const handleNextMission = () => {
    if (!completed) {
      completeMission("skills");
    }

    router.push("/Projects");
  };

  return (
    <main className="min-h-svh w-full bg-background px-4 pb-10 pt-24 text-foreground sm:px-6 sm:pb-12 sm:pt-28 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        {/* Reset Progress */}
        <div className="mb-6 flex justify-start">
          <ResetMissions />
        </div>

        {/* Progress */}
        <div className="mb-10 sm:mb-12">
          <ProgressBar />
        </div>

        {/* Skills */}
        <SkillsContent />

        {/* Navigation */}
        <div className="mt-8 flex flex-col-reverse justify-center gap-3 sm:mt-10 sm:flex-row">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted/10 sm:text-sm"
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          <button
            type="button"
            onClick={handleNextMission}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:opacity-90 sm:text-sm"
          >
            {completed ? "Next Mission" : "Complete Mission"}

            {completed ? <ArrowRight size={16} /> : <Check size={16} />}
          </button>
        </div>
      </div>
    </main>
  );
}
