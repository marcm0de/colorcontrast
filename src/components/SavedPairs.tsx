"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trash2, History, X } from "lucide-react";
import { useAppStore } from "@/lib/store";

interface Props {
  onSelect: (fg: string, bg: string) => void;
}

export default function SavedPairs({ onSelect }: Props) {
  const { savedPairs, removePair, clearPairs } = useAppStore();

  if (savedPairs.length === 0) {
    return (
      <div className="text-center py-8 opacity-40">
        <History size={32} className="mx-auto mb-2" />
        <p className="text-sm">No saved pairs yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold">
          <History size={18} />
          Saved Pairs ({savedPairs.length})
        </div>
        <button
          onClick={clearPairs}
          className="text-xs text-red-400 hover:text-red-300 transition-colors cursor-pointer"
        >
          Clear All
        </button>
      </div>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        <AnimatePresence>
          {savedPairs.map((pair) => (
            <motion.div
              key={pair.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors group"
            >
              <button
                onClick={() => onSelect(pair.fg, pair.bg)}
                className="flex items-center gap-3 flex-1 cursor-pointer"
              >
                <div className="flex">
                  <div
                    className="w-8 h-8 rounded-l-lg border border-white/20"
                    style={{ backgroundColor: pair.fg }}
                  />
                  <div
                    className="w-8 h-8 rounded-r-lg border border-white/20 border-l-0"
                    style={{ backgroundColor: pair.bg }}
                  />
                </div>
                <div className="text-xs font-mono">
                  {pair.fg} / {pair.bg}
                </div>
                <div className="text-xs opacity-50">{pair.ratio.toFixed(2)}:1</div>
              </button>
              <button
                onClick={() => removePair(pair.id)}
                className="opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity cursor-pointer"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
