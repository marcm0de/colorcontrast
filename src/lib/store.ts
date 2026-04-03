import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ColorPair {
  id: string;
  fg: string;
  bg: string;
  ratio: number;
  timestamp: number;
}

interface AppState {
  foreground: string;
  background: string;
  darkMode: boolean;
  savedPairs: ColorPair[];
  paletteColors: string[];

  setForeground: (c: string) => void;
  setBackground: (c: string) => void;
  swapColors: () => void;
  toggleDarkMode: () => void;
  savePair: (pair: Omit<ColorPair, "id" | "timestamp">) => void;
  removePair: (id: string) => void;
  clearPairs: () => void;
  addPaletteColor: (c: string) => void;
  removePaletteColor: (c: string) => void;
  setPaletteColors: (colors: string[]) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      foreground: "#1a1a2e",
      background: "#e0e0e0",
      darkMode: false,
      savedPairs: [],
      paletteColors: ["#1a1a2e", "#e0e0e0", "#16213e", "#0f3460", "#e94560", "#ffffff"],

      setForeground: (c) => set({ foreground: c }),
      setBackground: (c) => set({ background: c }),
      swapColors: () =>
        set((s) => ({ foreground: s.background, background: s.foreground })),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      savePair: (pair) =>
        set((s) => ({
          savedPairs: [
            { ...pair, id: crypto.randomUUID(), timestamp: Date.now() },
            ...s.savedPairs,
          ].slice(0, 50),
        })),
      removePair: (id) =>
        set((s) => ({ savedPairs: s.savedPairs.filter((p) => p.id !== id) })),
      clearPairs: () => set({ savedPairs: [] }),
      addPaletteColor: (c) =>
        set((s) => ({
          paletteColors: s.paletteColors.includes(c)
            ? s.paletteColors
            : [...s.paletteColors, c],
        })),
      removePaletteColor: (c) =>
        set((s) => ({
          paletteColors: s.paletteColors.filter((pc) => pc !== c),
        })),
      setPaletteColors: (colors) => set({ paletteColors: colors }),
    }),
    { name: "color-contrast-store" }
  )
);
