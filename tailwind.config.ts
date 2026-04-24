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
        burgundy: {
          50:  "#fdf2f4",
          100: "#fce7eb",
          200: "#f9d0da",
          300: "#f4a8ba",
          400: "#ec7593",
          500: "#e04570",
          600: "#cc2558",
          700: "#ab1847",
          800: "#8f1640",
          900: "#7a163b",
          950: "#44071d",
        },
        plum: {
          DEFAULT: "#5C1A38",
          dark:    "#3D0F25",
          light:   "#7A2450",
        },
        cream: "#FAF7F4",
        charcoal: "#1C1C1E",
      },
      fontFamily: {
        serif:  ["'Playfair Display'", "Georgia", "serif"],
        sans:   ["'Inter'", "system-ui", "sans-serif"],
        body:   ["'Lora'", "Georgia", "serif"],
      },
      borderRadius: {
        DEFAULT: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
