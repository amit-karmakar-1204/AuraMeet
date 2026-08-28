/** @type {import("tailwindcss").Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        neu: {
          light: {
            bg: "#E0E5EC",
            surface: "#E0E5EC",
            darkShadow: "#bcc2cb",
            lightShadow: "#ffffff",
            text: "#374151",
            subtext: "#6B7280",
            border: "#d1d5db"
          },
          dark: {
            bg: "#24272C",
            surface: "#24272C",
            darkShadow: "#181a1e",
            lightShadow: "#30343a",
            text: "#E5E7EB",
            subtext: "#9CA3AF",
            border: "#374151"
          },
          accent: {
            blue: "#4F46E5",
            teal: "#0D9488",
            purple: "#7C3AED",
            coral: "#E11D48",
            amber: "#D97706"
          }
        }
      },
      boxShadow: {
        // Light neumorphic shadows
        "neu-raised": "8px 8px 16px #bcc2cb, -8px -8px 16px #ffffff",
        "neu-raised-sm": "4px 4px 10px #c4c9d1, -4px -4px 10px #ffffff",
        "neu-raised-lg": "14px 14px 28px #bac0c9, -14px -14px 28px #ffffff",
        "neu-inset": "inset 4px 4px 8px #bcc2cb, inset -4px -4px 8px #ffffff",
        "neu-inset-sm": "inset 2px 2px 5px #c4c9d1, inset -2px -2px 5px #ffffff",
        "neu-inset-deep": "inset 6px 6px 12px #b2b9c3, inset -6px -6px 12px #ffffff",
        "neu-convex": "linear-gradient(145deg, #f0f5fd, #cacfd6)",
        
        // Dark neumorphic shadows
        "neu-dark-raised": "8px 8px 18px #181a1e, -8px -8px 18px #30343a",
        "neu-dark-raised-sm": "4px 4px 10px #181a1e, -4px -4px 10px #30343a",
        "neu-dark-raised-lg": "14px 14px 28px #141519, -14px -14px 28px #343840",
        "neu-dark-inset": "inset 4px 4px 8px #181a1e, inset -4px -4px 8px #30343a",
        "neu-dark-inset-sm": "inset 2px 2px 5px #181a1e, inset -2px -2px 5px #30343a",
        "neu-dark-inset-deep": "inset 6px 6px 12px #141519, inset -6px -6px 12px #32373e",

        // Glow
        "neu-glow-accent": "0 0 20px rgba(79, 70, 229, 0.4)",
        "neu-glow-coral": "0 0 20px rgba(225, 29, 72, 0.4)"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"]
      },
      keyframes: {
        pulseRing: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.08)", opacity: "1" }
        },
        waveBar: {
          "0%, 100%": { height: "4px" },
          "50%": { height: "24px" }
        }
      },
      animation: {
        "pulse-ring": "pulseRing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "wave-bar": "waveBar 1s ease-in-out infinite"
      }
    },
  },
  plugins: [],
}
