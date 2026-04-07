import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx,scss,css}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#E3350D",
        accent: "#FFCB05",
        secondary: "#3B4CCA",
        "nav-bg": "#1A1F3C",
        background: "#F5F5F7",
        surface: "#FFFFFF",
        "text-primary": "#1A1F3C",
        "text-muted": "#6B7280",
        "ad-placeholder": "#E0E0E0",
        rarity: {
          common: "#9E9E9E",
          uncommon: "#4CAF50",
          rare: "#3B4CCA",
          "ultra-rare": "#F9A825",
        },
        // Legacy colors preserved for existing components
        black1: "#0F1117",
        error: "#EA2222",
        warm: {
          50: "#FFFBF5",
          100: "#FFF5E8",
          200: "#FFECD1",
          800: "#3D2E1A",
          accent: "#E8930C",
        },
        "dark-bg": "#0C0F18",
        "dark-card": "#1C2030",
        "dark-card-from": "#1A1F2B",
        "dark-card-to": "#0E1219",
        "dark-border": "#2D3348",
        "error-bg": "#FDE9E9",
        "error-dark": "#873135",
        muted: {
          DEFAULT: "#6B7280",
          dark: "#A3A09B",
          light: "#88857F",
          border: "#2E4666",
        },
      },
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
        nunito: ["Nunito", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.10)",
        nav: "0 -2px 12px rgba(0,0,0,0.15)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
