"use client";

import { useCallback, useState, useEffect } from "react";
import { isValidHex, normalizeHex } from "@/lib/color-utils";

interface Props {
  label: string;
  color: string;
  onChange: (hex: string) => void;
}

export default function ColorPicker({ label, color, onChange }: Props) {
  const [inputValue, setInputValue] = useState(color);

  useEffect(() => {
    setInputValue(color);
  }, [color]);

  const handleInput = useCallback(
    (val: string) => {
      setInputValue(val);
      const normalized = normalizeHex(val);
      if (isValidHex(normalized)) {
        onChange(normalized);
      }
    },
    [onChange]
  );

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold uppercase tracking-wide opacity-70">
        {label}
      </label>
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="color"
            value={color}
            onChange={(e) => {
              onChange(e.target.value);
              setInputValue(e.target.value);
            }}
            className="w-14 h-14 rounded-xl border-2 border-white/20 cursor-pointer shadow-md appearance-none bg-transparent [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-lg [&::-webkit-color-swatch]:border-none"
          />
        </div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => handleInput(e.target.value)}
          placeholder="#000000"
          maxLength={7}
          className="flex-1 px-4 py-3 rounded-xl border-2 border-white/10 bg-white/5 font-mono text-lg focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>
    </div>
  );
}
