"use client";

import { Check, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

import ProgressBar from "@/app/_components/ProgressBar";
import { useMissionStore } from "@/app/_store/Misson";

import ContactContent from "../../_lib/contact/contact";

export default function MissionContact() {
  const router = useRouter();

  const missions = useMissionStore((state) => state.missions);
  const completeMission = useMissionStore((state) => state.completeMission);

  const isCompleted =
    missions.find((mission) => mission.id === "contact")?.completed ?? false;

  const handleComplete = () => {
    if (!isCompleted) {
      completeMission("contact");
    }

    router.push("/");
  };

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <ProgressBar />
      </div>

      <ContactContent />

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-12 text-center sm:px-6 sm:pb-16">
        <button
          type="button"
          onClick={handleComplete}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={19} />
              Go to Main Page
            </>
          ) : (
            <>
              <Check size={19} />
              Complete Mission
            </>
          )}
        </button>

        {isCompleted && (
          <p className="mt-4 text-sm text-primary">
            Congratulations! You've completed the Contact mission.
          </p>
        )}
      </div>
    </>
  );
}
