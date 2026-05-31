import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "Consolas", "monospace"],
      },
      colors: {
        navy: {
          900: "#030712",
          800: "#0a1628",
          700: "#0f1f3d",
          600: "#162549",
          500: "#1e3a5f",
        },
        slate: {
          850: "#0f172a",
          900: "#0a0f1a",
        },
        gold: {
          400: "#f0c060",
          500: "#d4a855",
          600: "#b8922f",
          700: "#9a7825",
        },
        legal: {
          l1: "#dc2626",
          l2: "#d97706",
          l3: "#16a34a",
        },
      },
      animation: {
        "score-fill": "scoreFill 1.2s ease-out forwards",
        "fade-up": "fadeUp 0.4s ease-out forwards",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        scoreFill: {
          "0%": { width: "0%" },
          "100%": { width: "var(--score-width)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
