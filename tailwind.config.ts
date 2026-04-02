import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#142542",
        secondary: "#EEF0F2",
        "neon-blue": "#00A8FF",
        "neon-white": "#F5F5F5",
        "stadium-dark": "#0A0B0F",
        "stadium-blue": "#1A2A44",
      },
      backgroundImage: {
        "athlete-gradient": "linear-gradient(to bottom, #0A0B0F, #1A2A44, #0A0B0F)",
        "neon-glow": "radial-gradient(circle, rgba(0, 168, 255, 0.4) 0%, transparent 70%)",
      },
      animation: {
        "stadium-pulse": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
