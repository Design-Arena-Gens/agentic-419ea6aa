import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sunrise: {
          50: "#fff8f1",
          100: "#ffe8cc",
          200: "#ffd199",
          300: "#ffb266",
          400: "#ff9240",
          500: "#ff6b00",
          600: "#db4f00",
          700: "#b43700",
          800: "#862600",
          900: "#561600"
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
