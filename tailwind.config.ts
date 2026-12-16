import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Inter"',
          "system-ui",
          "sans-serif",
        ],
        mono: [
          '"SF Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      colors: {
        apple: {
          bg: "#F5F5F7",
          card: "#FFFFFF",
          ink: "#1D1D1F",
          muted: "#6E6E73",
          blue: "#0071E3",
          darkBg: "#000000",
          darkCard: "#1C1C1E",
          darkElevated: "#2C2C2E",
        },
      },
    },
  },
  plugins: [],
};

export default config;
