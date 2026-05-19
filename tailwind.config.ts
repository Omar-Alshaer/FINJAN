import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        finjan: {
          ivory: "#F1E5D8",
          parchment: "#E7D2BA",
          mahogany: "#2A1208",
          bronze: "#AA6B2D",
          dark: "#4B3621",
          coffee: "#6F4E37",
          cream: "#F5F0E1",
          green: "#7A8C74",
          copper: "#B87333",
          warm: "#C47A32",
          muted: "#B8A58A",
          beige: "#D8C8AF",
          surface: "#16100B",
          surface2: "#1E140D",
          surface3: "#24170F",
          ink: "#0D0906"
        }
      },
      boxShadow: {
        copper: "0 18px 60px rgba(184, 115, 51, 0.18)",
        coffee: "0 20px 70px rgba(0, 0, 0, 0.48)"
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        arabic: ["var(--font-cairo)", "Tahoma", "sans-serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"]
      },
      backgroundImage: {
        "arabic-pattern":
          "radial-gradient(circle at 20% 20%, rgba(184,115,51,.18) 0 1px, transparent 1px), radial-gradient(circle at 80% 60%, rgba(245,240,225,.12) 0 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
