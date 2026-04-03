"use client";

import { motion } from "framer-motion";

interface Props {
  fg: string;
  bg: string;
}

export default function LivePreview({ fg, bg }: Props) {
  return (
    <motion.div
      layout
      className="rounded-2xl overflow-hidden border border-white/10 shadow-lg"
      style={{ backgroundColor: bg }}
    >
      <div className="p-6 space-y-3">
        <h3 className="text-2xl font-bold" style={{ color: fg }}>
          Heading Preview
        </h3>
        <p className="text-base leading-relaxed" style={{ color: fg }}>
          The quick brown fox jumps over the lazy dog. This paragraph demonstrates
          how your foreground color appears on the background at normal text size.
        </p>
        <p className="text-sm" style={{ color: fg }}>
          Small text sample — this is what caption or fine-print text looks like
          with your chosen color combination.
        </p>
        <div className="flex gap-2 pt-2">
          <button
            className="px-4 py-2 rounded-lg text-sm font-semibold border-2"
            style={{ color: fg, borderColor: fg }}
          >
            Button
          </button>
          <button
            className="px-4 py-2 rounded-lg text-sm font-semibold"
            style={{ backgroundColor: fg, color: bg }}
          >
            Filled Button
          </button>
        </div>
      </div>
    </motion.div>
  );
}
