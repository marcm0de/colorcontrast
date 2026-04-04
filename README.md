# ColorContrast 🎨

A WCAG contrast ratio checker and color accessibility tool. Pick foreground and background colors, get instant accessibility ratings, and find suggestions for compliant color pairs.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)

## Features

- **WCAG Contrast Checker** — Real-time AA and AAA compliance evaluation for normal and large text
- **Color Picker** — Hex, RGB input with visual picker for foreground and background
- **Live Preview** — See how your text looks on the chosen background in real time
- **Swap Colors** — One-click foreground ↔ background swap
- **Accessibility Suggestions** — Get auto-suggested compliant alternatives when contrast is too low
- **Palette Matrix** — Check contrast across a full palette of colors at once
- **Save Pairs** — Bookmark your favorite color combinations
- **Export** — Export saved pairs for use in your projects
- **Dark/Light Mode** — Toggle between themes

## Screenshot

<!-- Add a screenshot here -->
![ColorContrast Screenshot](screenshot.png)

## Getting Started

```bash
git clone https://github.com/marcm0de/colorcontrast.git
cd colorcontrast
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) (State Management)
- [Framer Motion](https://www.framer.com/motion/) (Animations)
- [Lucide React](https://lucide.dev/) (Icons)

## WCAG Guidelines

| Level | Normal Text | Large Text |
|-------|------------|------------|
| AA    | ≥ 4.5:1   | ≥ 3:1     |
| AAA   | ≥ 7:1     | ≥ 4.5:1   |

Large text = 18pt+ or 14pt+ bold.

## License

[MIT](LICENSE)
