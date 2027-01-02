import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "bounce-down": "bounce-down 1.5s ease-in-out infinite",
        drift: "drift 18s ease-in-out infinite",
        "drift-reverse": "drift 24s ease-in-out infinite reverse",
        shine: "shine 5s ease-in-out infinite",
        bob: "bob 5s ease-in-out infinite",
        "rise-in": "rise-in 0.7s ease-out backwards",
        "rotate-word": "rotate-word 9s ease-in-out infinite backwards",
        "rise-in-bounce":
          "rise-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) backwards",
        "pulse-ring": "pulse-ring 3s ease-out infinite",
      },
      keyframes: {
        "bounce-down": {
          "0%, 100%": { transform: "translateY(0) rotate(90deg)" },
          "50%": { transform: "translateY(8px) rotate(90deg)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "33%": { transform: "translate(18vw, 12vh)" },
          "66%": { transform: "translate(6vw, 28vh)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(-4px)" },
          "50%": { transform: "translateY(4px)" },
        },
        "rise-in": {
          from: { opacity: "0", transform: "translateY(60px)" },
        },
        "rotate-word": {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "5.56%, 33.33%": { transform: "translateY(0)", opacity: "1" },
          "38.89%, 100%": { transform: "translateY(-100%)", opacity: "0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "80%, 100%": { transform: "scale(2)", opacity: "0" },
        },
        shine: {
          "0%, 70%": { transform: "translateX(-200%) skewX(-15deg)" },
          "100%": { transform: "translateX(450%) skewX(-15deg)" },
        },
      },
      fontFamily: {
        mont: ["var(--font-mont)", ...fontFamily.sans],
      },
      backgroundImage: {
        glow: "radial-gradient(closest-side, hsl(var(--primary)), transparent)",
        circular:
          "repeating-radial-gradient(hsl(var(--primary)) 2px,transparent 5px,transparent 40px)",
        "circular-sm":
          "repeating-radial-gradient(hsl(var(--primary)) 2px,transparent 5px,transparent 60px)",
        "circular-md":
          "repeating-radial-gradient(hsl(var(--primary)) 2px,transparent 5px,transparent 80px)",
        "circular-lg":
          "repeating-radial-gradient(hsl(var(--primary)) 2px,transparent 5px,transparent 100px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        "bk-purple-50": "#f5eafb",
        "bk-purple-100": "#e0c0f2",
        "bk-purple-200": "#d6aaee",
        "bk-purple-300": "#c280e5",
        "bk-purple-400": "#a341d8",
        "bk-purple-500": "#992bd4",
        "bk-purple-600": "#8927be",
        "bk-purple-700": "#7a23a9",
        "bk-purple-800": "#6b1e94",
        "bk-purple-900": "#5c1a7f",
        "bk-purple-1000": "#4c166a",
      },
    },
  },
  plugins: [],
};
export default config;
