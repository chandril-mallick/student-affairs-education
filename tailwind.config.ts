import type { Config } from "tailwindcss";
/* TD Physics Brand Guidelines V1.0 — solid colours only, no gradients.
   60% Chalk/white surfaces, 30% Obsidian Slate, 10% Cobalt/Amber/Teal accents. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cobalt: "#14337F", // Student Affairs navy
        obsidian: "#0B1F4A", // Student Affairs navy
        amberx: "#C9A227", // Student Affairs gold
        tealx: "#0D9488", // Vector Teal
        chalk: "#F8FAFC",
        border: "#E2E8F0",
        graphite: "#475569",
        // semantic aliases (legacy class names, brand values)
        navy: "#0B1F4A",
        navy2: "#0B1F4A",
        cyanx: "#14337F",
        cyansoft: "#F8FAFC",
        mist: "#F8FAFC",
        ink: "#0B1F4A",
        muted: "#475569",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
