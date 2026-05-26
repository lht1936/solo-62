/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        bg: {
          DEFAULT: "#1a1a1a",
          card: "#2a2a2a",
          hover: "#3a3a3a",
          border: "#404040",
        },
        accent: {
          DEFAULT: "#ff6b35",
          hover: "#ff8a5c",
          muted: "#ff6b3533",
        },
        text: {
          DEFAULT: "#e5e5e5",
          muted: "#a3a3a3",
          dim: "#737373",
        },
        danger: {
          DEFAULT: "#ef4444",
          muted: "#ef444433",
        },
        success: {
          DEFAULT: "#22c55e",
          muted: "#22c55e33",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scan-line": "scan 1.5s ease-in-out infinite",
      },
      keyframes: {
        scan: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
