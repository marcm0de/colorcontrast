"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Grid3X3 } from "lucide-react";
import { contrastRatio, isValidHex, normalizeHex } from "@/lib/color-utils";
import { useAppStore } from "@/lib/store";

export default function PaletteMatrix() {
  const { paletteColors, addPaletteColor, removePaletteColor } = useAppStore();
  const [newColor, setNewColor] = useState("#");

  const handleAdd = () => {
    const hex = normalizeHex(newColor);
    if (isValidHex(hex)) {
      addPaletteColor(hex.toLowerCase());
      setNewColor("#");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2 font-semibold text-lg">
        <Grid3X3 size={20} />
        Palette Accessibility Matrix
      </div>

      <div className="flex gap-2 flex-wrap items-center">
        {paletteColors.map((c) => (
          <div key={c} className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 border border-white/10">
            <div
              className="w-5 h-5 rounded border border-white/20"
              style={{ backgroundColor: c }}
            />
            <span className="font-mono text-xs">{c}</span>
            <button
              onClick={() => removePaletteColor(c)}
              className="ml-1 opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
        <div className="flex items-center gap-1">
          <input
            type="text"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="#hex"
            maxLength={7}
            className="w-24 px-2 py-1 rounded-lg border border-white/10 bg-white/5 font-mono text-xs focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={handleAdd}
            className="p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {paletteColors.length >= 2 && (
        <div className="overflow-x-auto">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-xs opacity-50">FG ↓ / BG →</th>
                {paletteColors.map((bg) => (
                  <th key={bg} className="p-2">
                    <div
                      className="w-8 h-8 rounded border border-white/20 mx-auto"
                      style={{ backgroundColor: bg }}
                      title={bg}
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paletteColors.map((fg) => (
                <tr key={fg}>
                  <td className="p-2">
                    <div
                      className="w-8 h-8 rounded border border-white/20"
                      style={{ backgroundColor: fg }}
                      title={fg}
                    />
                  </td>
                  {paletteColors.map((bg) => {
                    const ratio = contrastRatio(fg, bg);
                    const passAA = ratio >= 4.5;
                    const passAAA = ratio >= 7;
                    return (
                      <td
                        key={`${fg}-${bg}`}
                        className={`p-1 text-center border border-white/5 rounded ${
                          fg === bg
                            ? "opacity-20"
                            : passAAA
                            ? "bg-green-500/20"
                            : passAA
                            ? "bg-yellow-500/20"
                            : "bg-red-500/20"
                        }`}
                      >
                        <div
                          className="text-xs font-bold rounded px-1 py-0.5"
                          style={{ color: fg, backgroundColor: bg }}
                        >
                          {ratio.toFixed(1)}
                        </div>
                        <div className="text-[10px] opacity-60">
                          {fg === bg ? "—" : passAAA ? "AAA" : passAA ? "AA" : "FAIL"}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
