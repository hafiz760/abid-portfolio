import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Manrope", "sans-serif"],
        display: ["var(--font-display)", "Sora", "sans-serif"]
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        border: "hsl(var(--border))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))"
      },
      boxShadow: {
        glow: "0 20px 60px -30px rgba(10, 80, 60, 0.6)",
        soft: "0 12px 30px -20px rgba(9, 80, 55, 0.35)"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(47, 255, 194, 0.25), transparent 55%), radial-gradient(circle at top right, rgba(22, 109, 83, 0.35), transparent 45%), linear-gradient(135deg, rgba(233, 255, 246, 0.9), rgba(235, 255, 251, 0.75))",
        "surface-gradient":
          "linear-gradient(145deg, rgba(255, 255, 255, 0.85), rgba(235, 255, 248, 0.6))"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
}

export default config
