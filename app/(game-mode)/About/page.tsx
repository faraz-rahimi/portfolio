"use client";

import { useRouter } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";

import ResetMissions from "@/app/_components/ResetMissons";
import ProgressBar from "@/app/_components/ProgressBar";
import { useMissionStore } from "@/app/_store/Misson";

import AboutContent from "../../_lib/about/about";

export default function MissionAbout() {
  const router = useRouter();

  const completed = useMissionStore((state) =>
    state.missions.some(
      (mission) => mission.id === "about" && mission.completed,
    ),
  );

  const completeMission = useMissionStore((state) => state.completeMission);

  const handleNextMission = () => {
    if (!completed) {
      completeMission("about");
    }

    router.push("/Skills");
  };

  return (
    <main className="min-h-svh w-full bg-background px-4 pb-10 pt-24 text-foreground sm:px-6 sm:pb-12 sm:pt-28 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Actions */}
        <div className="mb-6 flex justify-between">
          <ResetMissions />
        </div>

        {/* Progress */}
        <div className="mb-10 sm:mb-12">
          <ProgressBar />
        </div>

        {/* About Content */}
        <AboutContent />

        {/* Next Mission */}
        <div className="mt-9 flex justify-center sm:mt-12">
          <button
            type="button"
            onClick={handleNextMission}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:opacity-90 hover:shadow-xl sm:w-auto"
          >
            {completed ? "Next Mission" : "Complete Mission"}

            {completed ? <ArrowRight size={17} /> : <Check size={17} />}
          </button>
        </div>
      </div>
    </main>
  );
}
