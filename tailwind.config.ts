import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surgical slate + clinical teal — the Advance Dental Concepts
        // palette. Light, airy, clinical: ice-white base, deep slate-ink
        // text, teal as the single accent. Deliberately NOT the previous
        // clinics' forest green/amber (M&A), navy+vivid blue (Asad),
        // plum+honey (Dental Home) or terracotta (Advance Dental).
        // Token names are kept from the shared skeleton so components
        // work unchanged; only the values change.
        navy: {
          50: "#eef6f7",
          100: "#d7e9eb",
          200: "#b3d3d8",
          300: "#84b6bd",
          400: "#51969f",
          500: "#2f7d88",
          600: "#0e7c86",
          700: "#0b646d",
          800: "#0d2836",
          900: "#0a1f2a",
          950: "#061420",
        },
        // Clinical teal — the accent (buttons, highlights).
        accent: {
          DEFAULT: "#0e7c86",
          dark: "#0b646d",
          light: "#d7e9eb",
        },
        ice: "#f3f7f8",
        mist: "#dcebed",
        gold: "#d9a441",
        ink: "#0d2836",
        muted: "#47606b",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', "sans-serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
