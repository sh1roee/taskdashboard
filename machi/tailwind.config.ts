// =============================================================================
// tailwind.config.ts
// QE360 Intern Task Manager — Tailwind CSS Configuration
// Craft-aesthetic theme: warm canvas, serif editorial titles, ink typography.
//   Inter  → body/meta/labels (--font-inter)
//   Lora   → task titles / editorial serif (--font-lora)
// =============================================================================

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/types/**/*.ts",
    "./src/data/**/*.ts",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
      colors: {
        // Craft canvas palette
        canvas:  "#FAF9F6",          // warm off-white page bg
        ink:     "#1C1917",          // near-black text
        inkMuted:"#78716C",          // stone-500 muted text
        border:  "#E7E5E4",          // stone-200 hairline border
        card:    "#FFFFFF",          // pure white cards
        // Priority badge fills (bg / text in Tailwind arbitrary)
        criticalBg: "#FEE2E2",
        criticalFg: "#991B1B",
        highBg:     "#FEF3C7",
        highFg:     "#92400E",
        mediumBg:   "#CCFBF1",
        mediumFg:   "#115E59",
        lowBg:      "#F5F5F4",
        lowFg:      "#57534E",
      },
      borderRadius: {
        card: "14px",
        pill: "999px",
      },
      keyframes: {
        strikethrough: {
          "0%":   { width: "0%" },
          "100%": { width: "100%" },
        },
        fadeIn: {
          "0%":   { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        checkPop: {
          "0%":   { transform: "scale(0.7)", opacity: "0" },
          "60%":  { transform: "scale(1.2)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        ringFill: {
          "0%":   { strokeDashoffset: "var(--ring-full)" },
          "100%": { strokeDashoffset: "var(--ring-offset)" },
        },
      },
      animation: {
        "fade-in":    "fadeIn 200ms ease both",
        "check-pop":  "checkPop 200ms ease both",
        "ring-fill":  "ringFill 800ms cubic-bezier(0.4,0,0.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
