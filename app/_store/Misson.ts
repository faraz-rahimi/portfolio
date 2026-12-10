import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { missions, type MissionId } from "../_lib/missions";

type Mission = {
  id: MissionId;
  completed: boolean;
};

type MissionStore = {
  missions: Mission[];
  completeMission: (id: MissionId) => void;
  resetMissions: () => void;
};

const initialMissions: Mission[] = missions.map(({ id }) => ({
  id,
  completed: false,
}));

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

/** True once the given mission is completed. */
export const useMissionCompleted = (id: MissionId) =>
  useMissionStore((state) =>
    state.missions.some((mission) => mission.id === id && mission.completed),
  );
