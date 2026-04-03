"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { suggestAccessibleColors, contrastRatio } from "@/lib/color-utils";

interface Props {
  fg: string;
  bg: string;
  ratio: number;
  onSelectFg: (c: string) => void;
  onSelectBg: (c: string) => void;
}

export default function Suggestions({ fg, bg, ratio, onSelectFg, onSelectBg }: Props) {
  if (ratio >= 4.5) return null;

  const fgSuggestions = suggestAccessibleColors(fg, bg, 4.5, 3);
  const bgSuggestions = suggestAccessibleColors(bg, fg, 4.5, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-5 space-y-4"
    >
      <div className="flex items-center gap-2 text-amber-400 font-semibold">
        <Lightbulb size={18} />
        Accessible Alternatives
      </div>

      {fgSuggestions.length > 0 && (
        <div>
          <div className="text-xs uppercase tracking-wide opacity-60 mb-2">
            Adjust Foreground
          </div>
          <div className="flex gap-2 flex-wrap">
            {fgSuggestions.map((hex) => (
              <button
                key={hex}
                onClick={() => onSelectFg(hex)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-amber-400/50 transition-colors cursor-pointer"
              >
                <div
                  className="w-5 h-5 rounded-md border border-white/20"
                  style={{ backgroundColor: hex }}
                />
                <span className="font-mono text-xs">{hex}</span>
                <span className="text-xs opacity-50">
                  {contrastRatio(hex, bg).toFixed(1)}:1
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {bgSuggestions.length > 0 && (
        <div>
          <div className="text-xs uppercase tracking-wide opacity-60 mb-2">
            Adjust Background
          </div>
          <div className="flex gap-2 flex-wrap">
            {bgSuggestions.map((hex) => (
              <button
                key={hex}
                onClick={() => onSelectBg(hex)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-amber-400/50 transition-colors cursor-pointer"
              >
                <div
                  className="w-5 h-5 rounded-md border border-white/20"
                  style={{ backgroundColor: hex }}
                />
                <span className="font-mono text-xs">{hex}</span>
                <span className="text-xs opacity-50">
                  {contrastRatio(fg, hex).toFixed(1)}:1
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
