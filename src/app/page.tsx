"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRightLeft, Save, Sun, Moon, Palette } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { evaluateContrast, suggestAccessibleColors } from "@/lib/color-utils";
import ColorPicker from "@/components/ColorPicker";
import ContrastResult from "@/components/ContrastResult";
import LivePreview from "@/components/LivePreview";
import Suggestions from "@/components/Suggestions";
import PaletteMatrix from "@/components/PaletteMatrix";
import SavedPairs from "@/components/SavedPairs";
import ExportButton from "@/components/ExportButton";

export default function Home() {
  const {
    foreground,
    background,
    darkMode,
    setForeground,
    setBackground,
    swapColors,
    toggleDarkMode,
    savePair,
  } = useAppStore();

  const result = evaluateContrast(foreground, background);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleSave = () => {
    savePair({ fg: foreground, bg: background, ratio: result.ratio });
  };

  const handleSelectPair = (fg: string, bg: string) => {
    setForeground(fg);
    setBackground(bg);
  };

  const handleAutoFix = () => {
    // Try adjusting foreground first (keeps background stable)
    const fgSuggestions = suggestAccessibleColors(foreground, background, 4.5, 1);
    if (fgSuggestions.length > 0) {
      setForeground(fgSuggestions[0]);
      return;
    }
    // Fallback: adjust background
    const bgSuggestions = suggestAccessibleColors(background, foreground, 4.5, 1);
    if (bgSuggestions.length > 0) {
      setBackground(bgSuggestions[0]);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#0d0d1a] text-white"
          : "bg-[#f5f5f7] text-gray-900"
      }`}
    >
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Palette className="text-blue-500" size={28} />
            <h1 className="text-xl font-bold tracking-tight">ColorContrast</h1>
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-medium">
              WCAG 2.1
            </span>
          </div>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            title="Toggle dark/light mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Top section: Color pickers + Result */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Pickers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl p-6 space-y-6 ${
              darkMode ? "bg-white/5 border border-white/10" : "bg-white border border-gray-200 shadow-sm"
            }`}
          >
            <ColorPicker
              label="Foreground"
              color={foreground}
              onChange={setForeground}
            />

            <div className="flex justify-center">
              <button
                onClick={swapColors}
                className="p-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer shadow-lg"
                title="Swap colors"
              >
                <ArrowRightLeft size={20} />
              </button>
            </div>

            <ColorPicker
              label="Background"
              color={background}
              onChange={setBackground}
            />

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Save size={16} />
                Save Pair
              </button>
              <ExportButton fg={foreground} bg={background} result={result} />
            </div>
          </motion.div>

          {/* Right: Results + Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <div
              className={`rounded-2xl p-6 ${
                darkMode ? "bg-white/5 border border-white/10" : "bg-white border border-gray-200 shadow-sm"
              }`}
            >
              <ContrastResult result={result} onAutoFix={handleAutoFix} />
            </div>

            <LivePreview fg={foreground} bg={background} />

            <Suggestions
              fg={foreground}
              bg={background}
              ratio={result.ratio}
              onSelectFg={setForeground}
              onSelectBg={setBackground}
            />
          </motion.div>
        </div>

        {/* Palette Matrix */}
        <div
          className={`rounded-2xl p-6 ${
            darkMode ? "bg-white/5 border border-white/10" : "bg-white border border-gray-200 shadow-sm"
          }`}
        >
          <PaletteMatrix />
        </div>

        {/* Saved Pairs */}
        <div
          className={`rounded-2xl p-6 ${
            darkMode ? "bg-white/5 border border-white/10" : "bg-white border border-gray-200 shadow-sm"
          }`}
        >
          <SavedPairs onSelect={handleSelectPair} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-sm opacity-40">
        ColorContrast — WCAG 2.1 Accessibility Checker
      </footer>
    </div>
  );
}
