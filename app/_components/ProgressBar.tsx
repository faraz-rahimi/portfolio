"use client";

import { useRouter } from "next/navigation";
import { useMissionStore } from "../_store/Misson";
import { Check, LockKeyhole } from "lucide-react";

const missions = [
  { id: "about", title: "About Me", route: "/About" },
  { id: "skills", title: "Skills", route: "/Skills" },
  { id: "projects", title: "Projects", route: "/Projects" },
  { id: "contact", title: "Contact", route: "/Contact" },
];

export default function ProgressBar() {
  const router = useRouter();

  const completedMissions = useMissionStore((state) => state.missions);

  const isCompleted = (id: string) =>
    completedMissions.some((mission) => mission.id === id && mission.completed);

  const completedCount = missions.filter((mission) =>
    isCompleted(mission.id),
  ).length;

  return (
    <aside className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 sm:block">
      <div className="flex flex-col items-center rounded-2xl border border-border bg-background p-3 shadow-lg">
        <span className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-muted">
          Journey
        </span>

        <div className="flex flex-col items-center">
          {missions.map((mission, index) => {
            const completed = isCompleted(mission.id);

            const previousCompleted =
              index === 0 || isCompleted(missions[index - 1].id);

            const disabled = !previousCompleted;

            return (
              <div key={mission.id} className="flex flex-col items-center">
                <button
                  type="button"
                  disabled={disabled}
                  title={
                    disabled
                      ? "Complete the previous mission first"
                      : mission.title
                  }
                  aria-label={`${mission.title}${
                    completed
                      ? ", completed"
                      : disabled
                        ? ", locked"
                        : ", available"
                  }`}
                  onClick={() => {
                    if (!disabled) {
                      router.push(mission.route);
                    }
                  }}
                  className={`flex size-8 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    completed
                      ? "border-primary bg-primary text-white"
                      : disabled
                        ? "cursor-not-allowed border-border bg-muted/20 text-muted/50"
                        : "border-border bg-background text-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {completed ? (
                    <Check size={15} strokeWidth={2.5} />
                  ) : disabled ? (
                    <LockKeyhole size={13} />
                  ) : (
                    <span className="text-xs font-semibold">{index + 1}</span>
                  )}
                </button>

                <span className="mb-3 mt-1 max-w-16 text-center text-[9px] text-muted">
                  {mission.title}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-1 border-t border-border pt-3 text-center">
          <p className="text-xs font-semibold text-foreground">
            {completedCount}/{missions.length}
          </p>
          <p className="text-[9px] text-muted">Completed</p>
        </div>
      </div>
    </aside>
  );
}
