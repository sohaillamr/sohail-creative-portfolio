/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0D0D0D",
        bone: "#F5F5F7",
        chrome: "#C9D2D7",
        volt: "#C7FF2E",
        plasma: "#FF3CF7",
        signal: "#00F0FF",
        ember: "#FF6B1A",
      },
      fontFamily: {
        display: ["Inter Tight", "Arial Black", "Impact", "sans-serif"],
        mono: ["IBM Plex Mono", "SFMono-Regular", "Consolas", "monospace"],
        sans: ["Inter", "Arial", "sans-serif"],
      },
      letterSpacing: {
        telemetry: "0.22em",
      },
      boxShadow: {
        chrome: "0 0 0 1px rgba(245,245,247,0.2), 0 24px 80px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};
