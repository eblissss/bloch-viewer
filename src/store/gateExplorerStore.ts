import { create } from "zustand";
import {
  QuantumState,
  createState,
  stateVectorToBloch,
  blochToStateVector,
} from "@/lib/quantum/state";
import { gates, applyGate, GateMatrix } from "@/lib/quantum/gates";
import { Complex } from "@/lib/quantum/state";

interface GateHistoryItem {
  gateId: string;
  gateName: string;
  state: QuantumState;
  timestamp: number;
}

interface GateExplorerState {
  // Current state
  currentState: QuantumState;

  // History for time-scrubbing
  history: GateHistoryItem[];
  currentHistoryIndex: number;

  // UI state
  isAnimating: boolean;
  trailEnabled: boolean;

  // Actions
  applyGate: (gateId: string, theta?: number) => void;
  setState: (state: QuantumState, stateName?: string) => void;
  setStateFromBloch: (theta: number, phi: number) => void;
  goToHistoryIndex: (index: number) => void;
  stepBack: () => void;
  stepForward: () => void;
  reset: () => void;
  clearHistory: () => void;
  setTrailEnabled: (enabled: boolean) => void;
}

export const useGateExplorerStore = create<GateExplorerState>((set, get) => ({
  currentState: createState.zero(),
  history: [
    {
      gateId: "initial",
      gateName: "|0⟩",
      state: createState.zero(),
      timestamp: Date.now(),
    },
  ],
  currentHistoryIndex: 0,
  isAnimating: false,
  trailEnabled: true,

  applyGate: (gateId: string, theta?: number) => {
    const state = get().currentState;

    // Get gate matrix
    let gateMatrix: GateMatrix;
    if (gateId === "Rx" || gateId === "Ry" || gateId === "Rz") {
      if (theta === undefined) theta = Math.PI / 2;
      gateMatrix = gates[gateId](theta);
    } else {
      gateMatrix = gates[
        gateId as keyof Omit<typeof gates, "Rx" | "Ry" | "Rz">
      ]() as GateMatrix;
    }

    // Apply gate to current state
    const newAmplitudes = applyGate(
      gateMatrix,
      state.amplitudes as [Complex, Complex],
    );
    const newState: QuantumState = {
      amplitudes: newAmplitudes,
    };
    const blochCoords = stateVectorToBloch(newState);
    newState.bloch = blochCoords;

    // Add to history (trim future if we're in the middle of history)
    const currentHistory = get().history.slice(
      0,
      get().currentHistoryIndex + 1,
    );
    const newHistory = [
      ...currentHistory,
      {
        gateId,
        gateName: gateId, // No rotation angle in gate name
        state: newState,
        timestamp: Date.now(),
      },
    ];

    set({
      currentState: newState,
      history: newHistory,
      currentHistoryIndex: newHistory.length - 1,
      isAnimating: true,
    });

    // Clear animation flag after animation completes
    setTimeout(() => set({ isAnimating: false }), 500);
  },

  setState: (state: QuantumState, stateName?: string) => {
    // Compute Bloch coordinates if not provided
    if (!state.bloch) {
      const blochCoords = stateVectorToBloch(state);
      state.bloch = blochCoords;
    }

    // Clear history when setting a preset state
    const newHistory = [
      {
        gateId: "preset",
        gateName: stateName || "|0⟩",
        state,
        timestamp: Date.now(),
      },
    ];

    set({
      currentState: state,
      history: newHistory,
      currentHistoryIndex: 0,
    });
  },

  setStateFromBloch: (theta: number, phi: number) => {
    const state = blochToStateVector(theta, phi);

    // Update current state without clearing history
    // This is for interactive dragging
    set({
      currentState: state,
    });
  },

  goToHistoryIndex: (index: number) => {
    const history = get().history;
    if (index >= 0 && index < history.length) {
      set({
        currentState: history[index].state,
        currentHistoryIndex: index,
      });
    }
  },

  stepBack: () => {
    const index = get().currentHistoryIndex;
    if (index > 0) {
      get().goToHistoryIndex(index - 1);
    }
  },

  stepForward: () => {
    const index = get().currentHistoryIndex;
    const maxIndex = get().history.length - 1;
    if (index < maxIndex) {
      get().goToHistoryIndex(index + 1);
    }
  },

  reset: () => {
    const initialState = createState.zero();
    set({
      currentState: initialState,
      history: [
        {
          gateId: "initial",
          gateName: "|0⟩",
          state: initialState,
          timestamp: Date.now(),
        },
      ],
      currentHistoryIndex: 0,
    });
  },

  clearHistory: () => {
    // Keep only the initial state (first item in history)
    const history = get().history;
    const initialItem = history[0];
    set({
      currentState: initialItem.state,
      history: [initialItem],
      currentHistoryIndex: 0,
    });
  },

  setTrailEnabled: (enabled: boolean) => {
    set({ trailEnabled: enabled });
  },
}));
