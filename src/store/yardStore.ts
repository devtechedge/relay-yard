import { create } from "zustand";
import { CameraMode } from "@/lib/sceneConfig";
import { Command, Simulation, Score, applyCommand, createInitialSimulation } from "@/lib/yardSimulation";

export type Quality = "high" | "balanced" | "performance";

export type YardState = {
  snapshot: Simulation;
  commands: Command[];
  cameraMode: CameraMode;
  reducedMotion: boolean;
  quality: Quality;
  helpOpen: boolean;
  paused: boolean;
  seed: string;
  issueCommand: (command: Command) => void;
  clearCommands: () => void;
  setSnapshot: (snapshot: Simulation) => void;
  setCameraMode: (mode: CameraMode) => void;
  toggleCamera: () => void;
  setReducedMotion: (value: boolean) => void;
  setQuality: (quality: Quality) => void;
  setHelpOpen: (value: boolean) => void;
  setPaused: (value: boolean) => void;
  resetSeed: (seed?: string) => void;
};

const CAMERA_ORDER: CameraMode[] = ["operator", "chase", "overview", "crane", "free"];

export const useYardStore = create<YardState>((set, get) => ({
  snapshot: createInitialSimulation("relay-yard"),
  commands: [],
  cameraMode: "operator",
  reducedMotion: typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  quality: "high",
  helpOpen: false,
  paused: false,
  seed: "relay-yard",
  issueCommand: (command) => {
    if (command.type === "reset") {
      const seed = command.seed ?? get().seed;
      set({ snapshot: createInitialSimulation(seed), commands: [command], seed });
      return;
    }
    set((state) => ({ commands: [...state.commands, command] }));
  },
  clearCommands: () => set({ commands: [] }),
  setSnapshot: (snapshot) => set({ snapshot }),
  setCameraMode: (mode) => set({ cameraMode: mode }),
  toggleCamera: () => set((state) => ({ cameraMode: CAMERA_ORDER[(CAMERA_ORDER.indexOf(state.cameraMode) + 1) % CAMERA_ORDER.length] ?? "operator" })),
  setReducedMotion: (value) => set({ reducedMotion: value }),
  setQuality: (quality) => set({ quality }),
  setHelpOpen: (value) => set({ helpOpen: value }),
  setPaused: (value) => set({ paused: value }),
  resetSeed: (seed = "relay-yard") => get().issueCommand({ type: "reset", seed }),
}));

export function scoreSummary(score: Score): string {
  return `Score ${Math.round(score.total)}. Couplings ${score.couplings}. Recoveries ${score.recoveries}. Route ${score.routeCompleted ? "complete" : "open"}.`;
}

export function commandWith(sim: Simulation, command: Command): Simulation {
  return applyCommand(sim, command);
}
