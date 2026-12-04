import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#E6F2F8",
          100: "#CCE5F1",
          200: "#99CBE3",
          300: "#5BA9CF",
          400: "#2481B0",
          500: "#015581",
          600: "#01486E",
          700: "#013B5A",
          800: "#012C43",
          900: "#011E2E",
        },
        steel: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#213242",
          900: "#152534",
          950: "#0D1B26",
        },
        ice: {
          400: "#38BDF8",
          500: "#0EA5E9",
        },
        surface: {
          canvas: "var(--surface-canvas)",
          card: "var(--surface-card)",
          subtle: "var(--surface-subtle)",
        },
        cta: {
          500: "#D97706",
          600: "#B45309",
        },
        status: {
          "success-bg": "var(--status-success-bg)",
          "success-border": "var(--status-success-border)",
          "success-text": "var(--status-success-text)",
          "danger-bg": "var(--status-danger-bg)",
          "danger-border": "var(--status-danger-border)",
          "danger-text": "var(--status-danger-text)",
          "warning-bg": "var(--status-warning-bg)",
          "warning-border": "var(--status-warning-border)",
          "warning-text": "var(--status-warning-text)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "industrial-grid":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "light-grid":
          "linear-gradient(to right, rgba(1,85,129,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(1,85,129,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-32": "32px 32px",
      },
    },
  },
  plugins: [],
};

export default config;
