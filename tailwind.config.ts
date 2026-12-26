import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        velvet: {
          950: "#0D0A14",
          900: "#151022",
          800: "#211936",
          700: "#31264D",
        },
        ivory: {
          50: "#FBF7F0",
          100: "#F4ECE0",
          200: "#E6D8C3",
          300: "#CEBC9F",
        },
        saffron: {
          DEFAULT: "#DF571B",
          bright: "#F47835",
          soft: "#FDF1E8",
        },
        marigold: {
          DEFAULT: "#DF9E26",
          light: "#F6CB6C",
          soft: "#FEF7E4",
        },
        crimson: {
          DEFAULT: "#B91C4A",
          soft: "#FDECF1",
        },
        ink: {
          DEFAULT: "#181421",
          muted: "#544D63",
        },
      },
      fontFamily: {
        display: [
          "var(--font-fraunces)",
          "var(--font-devanagari)",
          "Georgia",
          "serif",
        ],
        sans: [
          "var(--font-jakarta)",
          "var(--font-devanagari)",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 14px 36px -18px rgba(13, 10, 20, 0.18)",
        elevated: "0 24px 64px -22px rgba(13, 10, 20, 0.34)",
        glow: "0 0 42px -12px rgba(223, 87, 27, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
