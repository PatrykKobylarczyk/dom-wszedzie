import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.ts",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        cream: "#FAF6F1",
        ink: "#1C1815",
        "ink-soft": "#3E3830",
        muted: "#6B6459",
        line: "#E8E1D8",
        accent: {
          DEFAULT: "#C2669A",
          deep: "#9C4677",
          soft: "#F9E6EF",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "Times New Roman", "serif"],
        sans: ["var(--font-work-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-whisper)", "Georgia", "serif"],
      },
      maxWidth: {
        content: "1120px",
      },
    },
  },
  plugins: [],
};

export default config;
