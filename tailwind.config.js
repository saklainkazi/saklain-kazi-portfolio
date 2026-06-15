/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"]
      },
      colors: {
        ink: "#05070d",
        panel: "#0a0f1a",
        mist: "#dce7f7",
        cyan: "#5ce1e6",
        lime: "#b8f05a",
        rose: "#ff6b8a"
      },
      boxShadow: {
        glow: "0 0 60px rgba(92, 225, 230, 0.18)",
        soft: "0 24px 80px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};
