"use client";

import { motion } from "framer-motion";
import { Check, X, Wand2 } from "lucide-react";
import type { WCAGResult } from "@/lib/color-utils";

interface Props {
  result: WCAGResult;
  onAutoFix?: () => void;
}

function Badge({ pass, label }: { pass: boolean; label: string }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm ${
        pass
          ? "bg-green-500/20 text-green-400 border border-green-500/30"
          : "bg-red-500/20 text-red-400 border border-red-500/30"
      }`}
    >
      {pass ? <Check size={16} /> : <X size={16} />}
      {label}
    </motion.div>
  );
}

export default function ContrastResult({ result, onAutoFix }: Props) {
  const ratioColor =
    result.ratio >= 7
      ? "text-green-400"
      : result.ratio >= 4.5
      ? "text-yellow-400"
      : result.ratio >= 3
      ? "text-orange-400"
      : "text-red-400";

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="text-sm uppercase tracking-wide opacity-60 mb-1">
          Contrast Ratio
        </div>
        <motion.div
          key={result.ratio.toFixed(2)}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-5xl font-bold ${ratioColor}`}
        >
          {result.ratio.toFixed(2)}:1
        </motion.div>
      </div>

      {!result.normalAA && onAutoFix && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={onAutoFix}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold text-sm transition-all cursor-pointer shadow-lg shadow-purple-500/20"
        >
          <Wand2 size={16} />
          Fix This — Auto-adjust to nearest passing color
        </motion.button>
      )}

      <div className="space-y-3">
        <div>
          <div className="text-xs uppercase tracking-wide opacity-50 mb-2">
            Normal Text ({"<"}18pt / {"<"}14pt bold)
          </div>
          <div className="flex gap-2 flex-wrap">
            <Badge pass={result.normalAA} label="AA ≥ 4.5" />
            <Badge pass={result.normalAAA} label="AAA ≥ 7.0" />
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide opacity-50 mb-2">
            Large Text (≥18pt / ≥14pt bold)
          </div>
          <div className="flex gap-2 flex-wrap">
            <Badge pass={result.largeAA} label="AA ≥ 3.0" />
            <Badge pass={result.largeAAA} label="AAA ≥ 4.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
