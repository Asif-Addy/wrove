import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "hsl(var(--canvas))",
        surface: "hsl(var(--surface))",
        panel: "hsl(var(--panel))",
        ink: "hsl(var(--ink))",
        muted: "hsl(var(--muted))",
        line: "hsl(var(--line))",
        signal: "hsl(var(--signal))",
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        display: ["var(--font-instrument)", "serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      boxShadow: {
        "signal": "0 0 0 1px rgba(58, 153, 255, .16), 0 24px 80px rgba(0, 98, 255, .12)",
        "panel": "0 24px 70px rgba(0, 0, 0, .35)",
      },
      backgroundImage: {
        "blue-glow": "radial-gradient(circle at center, rgba(46, 144, 250, .2), transparent 62%)",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "-24" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "20%": { opacity: ".65" },
          "80%": { opacity: ".65" },
          "100%": { transform: "translateY(500%)", opacity: "0" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: ".45", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
      },
      animation: {
        dash: "dash 1.2s linear infinite",
        scan: "scan 5s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
