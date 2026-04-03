"use client";

import { Download } from "lucide-react";
import type { WCAGResult } from "@/lib/color-utils";

interface Props {
  fg: string;
  bg: string;
  result: WCAGResult;
}

export default function ExportButton({ fg, bg, result }: Props) {
  const exportAsText = () => {
    const text = [
      "ColorContrast — WCAG Accessibility Report",
      "==========================================",
      "",
      `Foreground: ${fg}`,
      `Background: ${bg}`,
      `Contrast Ratio: ${result.ratio.toFixed(2)}:1`,
      "",
      "WCAG 2.1 Results:",
      `  Normal Text AA (≥4.5):  ${result.normalAA ? "PASS ✓" : "FAIL ✗"}`,
      `  Normal Text AAA (≥7.0): ${result.normalAAA ? "PASS ✓" : "FAIL ✗"}`,
      `  Large Text AA (≥3.0):   ${result.largeAA ? "PASS ✓" : "FAIL ✗"}`,
      `  Large Text AAA (≥4.5):  ${result.largeAAA ? "PASS ✓" : "FAIL ✗"}`,
      "",
      `Generated: ${new Date().toISOString()}`,
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contrast-report-${fg.replace("#", "")}-${bg.replace("#", "")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportAsPng = () => {
    const canvas = document.createElement("canvas");
    const w = 600, h = 400;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#1a1a2e";
    ctx.roundRect(0, 0, w, h, 16);
    ctx.fill();

    // Title
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px system-ui, sans-serif";
    ctx.fillText("ColorContrast Report", 30, 45);

    // Color swatches
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.roundRect(30, 70, 80, 80, 12);
    ctx.fill();

    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(120, 70, 80, 80, 12);
    ctx.fill();

    // Labels
    ctx.fillStyle = "#aaaaaa";
    ctx.font = "14px monospace";
    ctx.fillText(`FG: ${fg}`, 30, 175);
    ctx.fillText(`BG: ${bg}`, 30, 195);

    // Ratio
    const ratioColor = result.ratio >= 7 ? "#4ade80" : result.ratio >= 4.5 ? "#facc15" : "#f87171";
    ctx.fillStyle = ratioColor;
    ctx.font = "bold 48px system-ui, sans-serif";
    ctx.fillText(`${result.ratio.toFixed(2)}:1`, 250, 130);

    // Results
    ctx.font = "16px system-ui, sans-serif";
    const items = [
      { label: "Normal AA (≥4.5)", pass: result.normalAA },
      { label: "Normal AAA (≥7.0)", pass: result.normalAAA },
      { label: "Large AA (≥3.0)", pass: result.largeAA },
      { label: "Large AAA (≥4.5)", pass: result.largeAAA },
    ];
    items.forEach((item, i) => {
      const y = 230 + i * 35;
      ctx.fillStyle = item.pass ? "#4ade80" : "#f87171";
      ctx.fillText(item.pass ? "✓" : "✗", 30, y);
      ctx.fillStyle = "#dddddd";
      ctx.fillText(item.label, 55, y);
    });

    // Preview
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(300, 200, 270, 170, 12);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.font = "bold 20px system-ui, sans-serif";
    ctx.fillText("Preview Text", 320, 240);
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillText("The quick brown fox", 320, 270);
    ctx.fillText("jumps over the lazy dog.", 320, 290);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `contrast-report-${fg.replace("#", "")}-${bg.replace("#", "")}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={exportAsPng}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        <Download size={16} />
        Export PNG
      </button>
      <button
        onClick={exportAsText}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-semibold text-sm transition-colors cursor-pointer"
      >
        <Download size={16} />
        Export Text
      </button>
    </div>
  );
}
