import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type Mission = {
  id: string;
  completed: boolean;
};

type MissionStore = {
  missions: Mission[];
  completeMission: (id: string) => void;
  resetMissions: () => void;
};

const initialMissions: Mission[] = [
  { id: "about", completed: false },
  { id: "skills", completed: false },
  { id: "projects", completed: false },
  { id: "contact", completed: false },
];

export const useMissionStore = create<MissionStore>()(
  persist(
    (set) => ({
      missions: initialMissions,

      completeMission: (id) =>
        set((state) => ({
          missions: state.missions.map((mission) =>
            mission.id === id ? { ...mission, completed: true } : mission,
          ),
        })),

      resetMissions: () => set({ missions: initialMissions }),
    }),
    {
      name: "portfolio-missions",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
