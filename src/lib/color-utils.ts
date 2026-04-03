// WCAG 2.1 Relative Luminance & Contrast Ratio utilities

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((c) => Math.round(Math.max(0, Math.min(255, c))).toString(16).padStart(2, "0"))
      .join("")
  );
}

/** sRGB channel → linear */
function srgbToLinear(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/** WCAG 2.1 relative luminance */
export function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  return (
    0.2126 * srgbToLinear(rgb.r) +
    0.7152 * srgbToLinear(rgb.g) +
    0.0722 * srgbToLinear(rgb.b)
  );
}

/** Contrast ratio between two hex colors (1–21) */
export function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export type WCAGLevel = "AAA" | "AA" | "FAIL";

export interface WCAGResult {
  ratio: number;
  normalAA: boolean;
  normalAAA: boolean;
  largeAA: boolean;
  largeAAA: boolean;
}

export function evaluateContrast(fg: string, bg: string): WCAGResult {
  const ratio = contrastRatio(fg, bg);
  return {
    ratio,
    normalAA: ratio >= 4.5,
    normalAAA: ratio >= 7,
    largeAA: ratio >= 3,
    largeAAA: ratio >= 4.5,
  };
}

/** Convert hex to HSL */
export function hexToHsl(hex: string): { h: number; s: number; l: number } | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: h * 360, s, l };
}

/** Convert HSL to hex */
export function hslToHex(h: number, s: number, l: number): string {
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  h = h / 360;
  let r: number, g: number, b: number;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return rgbToHex(Math.round(r * 255), Math.round(g * 255), Math.round(b * 255));
}

/**
 * Suggest the closest accessible color by adjusting lightness.
 * Returns suggestions that meet the target ratio against the anchor color.
 */
export function suggestAccessibleColors(
  colorToAdjust: string,
  anchorColor: string,
  targetRatio: number = 4.5,
  count: number = 3
): string[] {
  const hsl = hexToHsl(colorToAdjust);
  if (!hsl) return [];

  const suggestions: { hex: string; distance: number }[] = [];

  // Try adjusting lightness in small steps
  for (let l = 0; l <= 1; l += 0.005) {
    const candidate = hslToHex(hsl.h, hsl.s, l);
    const ratio = contrastRatio(candidate, anchorColor);
    if (ratio >= targetRatio) {
      const distance = Math.abs(l - hsl.l);
      suggestions.push({ hex: candidate, distance });
    }
  }

  // Sort by closest to original lightness
  suggestions.sort((a, b) => a.distance - b.distance);

  // Deduplicate and return top N
  const seen = new Set<string>();
  const result: string[] = [];
  for (const s of suggestions) {
    if (!seen.has(s.hex) && result.length < count) {
      seen.add(s.hex);
      result.push(s.hex);
    }
  }
  return result;
}

/** Check if a hex string is valid */
export function isValidHex(hex: string): boolean {
  return /^#?[0-9a-fA-F]{6}$/.test(hex);
}

/** Ensure hex has # prefix */
export function normalizeHex(hex: string): string {
  return hex.startsWith("#") ? hex : `#${hex}`;
}
